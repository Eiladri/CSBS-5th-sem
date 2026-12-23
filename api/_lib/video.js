/* Streams course videos from private Google Drive files to approved members.
   The browser names a logical asset, never a file. Files whose name starts with an underscore,
   or that sit in a folder that does, are not turned into public endpoints by Vercel. */
const crypto = require('node:crypto');
const {pipeline} = require('node:stream/promises');
const {Readable} = require('node:stream');

const MIN_CHUNK = 1 * 1024 * 1024;
const DEFAULT_CHUNK = 12 * 1024 * 1024; // 12 MiB: 4x fewer sequential round-trips than 3 MiB while streaming immediately.
const MAX_CHUNK = 32 * 1024 * 1024;
const MEMBER_CACHE_MS = 20 * 1000; // Short TTL avoids redundant Supabase checks during range bursts while limiting revocation window.
const MEMBER_CACHE_MAX = 256;
const project = 'https://hxeincmtsrjehztwbqjm.supabase.co';

let auth;
async function driveToken(credentials) {
  const {GoogleAuth} = require('google-auth-library');
  auth ||= new GoogleAuth({credentials:JSON.parse(credentials),
    scopes:['https://www.googleapis.com/auth/drive.readonly']});
  return auth.getAccessToken();
}

function resolveChunkSize(env) {
  const raw = Number(env.VIDEO_CHUNK_BYTES);
  if (!Number.isFinite(raw) || raw <= 0) return DEFAULT_CHUNK;
  return Math.max(MIN_CHUNK, Math.min(MAX_CHUNK, Math.floor(raw)));
}

// Hash tokens before storing so raw JWTs are never retained as cache keys.
const memberCache = new Map();
function tokenKey(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}
// Read only exp to cap cache TTL below token expiry; never trust unverified claims for authorization.
function jwtExpiryMs(token) {
  const parts = token.split('.');
  if (parts.length !== 3) return Infinity;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    return Number.isFinite(payload.exp) ? payload.exp * 1000 : Infinity;
  } catch {
    return Infinity;
  }
}
function getCachedRole(key) {
  const entry = memberCache.get(key);
  if (!entry) return null;
  if (Date.now() >= entry.expiresAt) {
    memberCache.delete(key);
    return null;
  }
  return entry.role;
}
function setCachedRole(key, role, token) {
  const exp = jwtExpiryMs(token);
  const expiresAt = Math.min(Date.now() + MEMBER_CACHE_MS, exp);
  if (expiresAt <= Date.now()) return;
  if (memberCache.size >= MEMBER_CACHE_MAX) {
    const oldest = memberCache.keys().next().value;
    if (oldest !== undefined) memberCache.delete(oldest);
  }
  memberCache.set(key, {role, expiresAt});
}
function clearMemberCache() {
  memberCache.clear();
}

/* MEDIA_REGISTRY_JSON: {"db-lecture":{"file":"<Drive file ID>","status":"draft"}}
   Anything not marked "published" is for the owner only. CN_DRIVE_FILE_ID still works for CN. */
let parsed = {};
function assets(env) {
  const text = env.MEDIA_REGISTRY_JSON || '';
  if (parsed.text !== text) {
    let list = {};
    try {
      const json = JSON.parse(text || '{}');
      if (!json || typeof json !== 'object' || Array.isArray(json)) throw Error();
      list = json;
    } catch { console.error('MEDIA_REGISTRY_JSON is not a valid JSON object. Only the CN lecture is available.'); }
    parsed = {text, list};
  }
  return parsed.list;
}
function findAsset(env, id) {
  const list = assets(env);
  const entry = Object.hasOwn(list,id) ? list[id] : id==='cn-lecture' ? {file:env.CN_DRIVE_FILE_ID,status:'published'} : null;
  return entry && typeof entry.file==='string' && /^[\w-]+$/.test(entry.file) ? entry : null;
}

// cookie and path name this endpoint's own session; fixed ties the older endpoint to one asset.
function createVideoHandler({cookie, path, fixed}) {
  const scope = 'Path='+path+'; HttpOnly; Secure; SameSite=Strict';
  const saved = new RegExp('(?:^|;\\s*)'+cookie+'=([\\w.-]+)(?:;|$)');
  return async function handler(req,res) {
    res.setHeader('Cache-Control','private, no-store');
    res.setHeader('Vary','Cookie, Origin');
    res.setHeader('Cross-Origin-Resource-Policy','same-origin');
    res.setHeader('X-Content-Type-Options','nosniff');
    const fail = (code,msg) => res.status(code).end(msg);
    const method = req.method;
    if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')
      return fail(403,'Same origin required');
    if (method === 'DELETE') {
      const oldToken = req.headers.cookie?.match(saved)?.[1];
      if (oldToken) memberCache.delete(tokenKey(oldToken));
      res.setHeader('Set-Cookie',cookie+'=; Max-Age=0; '+scope);
      return res.status(204).end();
    }
    if (!['POST','GET','HEAD'].includes(method)) return fail(405,'Unsupported method');
    const token = method === 'POST' ? req.headers.authorization?.match(/^Bearer ([\w.-]+)$/)?.[1]
      : req.headers.cookie?.match(saved)?.[1];
    if (!token) return fail(401,'Sign in again');
    const env = process.env, {GOOGLE_SERVICE_ACCOUNT_JSON:key, SUPABASE_PUBLISHABLE_KEY:apiKey} = env;
    if (!key || !apiKey || (fixed ? !findAsset(env,fixed) : !env.CN_DRIVE_FILE_ID && !env.MEDIA_REGISTRY_JSON))
      return fail(503,'Missing video configuration');
    // Stop asking Supabase or Drive as soon as the viewer leaves or skips.
    const stop = new AbortController();
    res.once('close',() => { if (!res.writableEnded) stop.abort(); });
    const t0 = Date.now();
    try {
      const keyHash = tokenKey(token);
      // POST always verifies live with Supabase so session opens/renewals enforce immediate revocation.
      let role = method === 'POST' ? null : getCachedRole(keyHash);
      const cacheHit = Boolean(role);
      // On a cache miss, fetch the Drive token and membership check in parallel.
      const access = method === 'POST' ? null : driveToken(key);
      access?.catch(() => {});
      if (!role) {
        // A student can read only their own row. The owner can read every row, and 'owner' sorts first.
        const member = await fetch(project+'/rest/v1/mission9_members?select=role&order=role.asc&limit=1',{
          headers:{apikey:apiKey,Authorization:'Bearer '+token},cache:'no-store',signal:stop.signal});
        if (!member.ok) {
          if (member.status === 401) memberCache.delete(keyHash);
          return fail(member.status===401?401:502,'Membership check failed');
        }
        const [row] = await member.json();
        if (!row) {
          memberCache.delete(keyHash);
          return fail(403,'Membership required');
        }
        role = row.role === 'owner' ? 'owner' : 'student';
        setCachedRole(keyHash, role, token);
      }
      const t1 = Date.now();
      if (method === 'POST') {
        res.setHeader('Set-Cookie',cookie+'='+token+'; Max-Age=300; '+scope);
        res.setHeader('Server-Timing','member;dur='+(t1-t0));
        return res.status(204).end();
      }
      const ids = fixed ? [fixed] : new URL(req.url,'http://localhost').searchParams.getAll('asset');
      if (ids.length!==1 || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(ids[0])) return fail(400,'Name one video');
      const asset = findAsset(env,ids[0]);
      // Unknown and unpublished look the same, so a student cannot discover drafts.
      const live = asset?.status === 'published';
      if (!asset || !live && role !== 'owner') return fail(404,'Video not available');
      const range = req.headers.range;
      const match = range?.match(/^bytes=(\d+)-(\d*)$/);
      if (range && !match) return fail(416,'Invalid range');
      const chunk = resolveChunkSize(env);
      const start = Number(match?.[1] || 0);
      // Preserve explicit zero end byte (bytes=0-0 must fetch 1 byte, not a full chunk).
      const requestedEnd = match?.[2] ? Number(match[2]) : Infinity;
      const end = method === 'HEAD' ? start : Math.min(requestedEnd,start+chunk-1);
      if (!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<start) return fail(416,'Invalid range');
      const upstream = await fetch('https://www.googleapis.com/drive/v3/files/'+asset.file+'?alt=media&supportsAllDrives=true',{
        headers:{Authorization:'Bearer '+await access,Range:'bytes='+start+'-'+end},cache:'no-store',signal:stop.signal});
      const cr = upstream.headers.get('content-range');
      const parts = cr?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
      if (upstream.status!==206 || !parts || +parts[1]!==start || +parts[2]>end || +parts[2]<start) {
        await upstream.body?.cancel();
        if (upstream.status===416 && cr) res.setHeader('Content-Range',cr);
        return fail([403,404,416,429].includes(upstream.status)?upstream.status:502,'Drive read failed');
      }
      const type = upstream.headers.get('content-type') || '';
      const headers = {'Accept-Ranges':'bytes','Content-Type':/^video\/[\w.+-]+$/.test(type)?type:'video/mp4',
        'Content-Length':+parts[2]-start+1,'Content-Range':cr,
        'Server-Timing':'member;dur='+(t1-t0)+';desc='+(cacheHit?'cache':'live')+', drive;dur='+(Date.now()-t1)};
      if (role === 'owner') headers['X-Media-Status'] = live ? 'published' : 'draft';
      if (method==='HEAD') {
        await upstream.body.cancel();
        delete headers['Content-Range'];
        headers['Content-Length']=parts[3];
        res.writeHead(200,headers);
        return res.end();
      }
      // Forward bytes immediately and cancel the upstream reader on disconnect.
      res.writeHead(206,headers);
      await pipeline(Readable.fromWeb(upstream.body), res);
    } catch {
      if (res.destroyed) return;
      if (res.headersSent) return res.destroy();
      return fail(502,'Video service unavailable');
    }
  };
}

createVideoHandler.clearMemberCache = clearMemberCache;
createVideoHandler.DEFAULT_CHUNK = DEFAULT_CHUNK;
createVideoHandler.MEMBER_CACHE_MS = MEMBER_CACHE_MS;
module.exports = createVideoHandler;
