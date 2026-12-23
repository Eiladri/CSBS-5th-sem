/* Streams course videos from private Google Drive files to approved members.
   The browser names a logical asset, never a file. Files whose name starts with an underscore,
   or that sit in a folder that does, are not turned into public endpoints by Vercel. */
const crypto = require('node:crypto');
const {pipeline} = require('node:stream/promises');
const {Readable} = require('node:stream');
const {readIndex, cut} = require('./mp4.js');
const MIN_CHUNK = 1 * 1024 * 1024;
const DEFAULT_CHUNK = 12 * 1024 * 1024; // 12 MiB: 4x fewer sequential round-trips than 3 MiB while streaming immediately.
const MAX_CHUNK = 32 * 1024 * 1024;
const MAX_INDEX = 96 * 1024 * 1024;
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

// One checked range of a Drive file. Anything but the exact bytes asked for is an error.
async function readDrive(file, access, start, end, signal) {
  const upstream = await fetch('https://www.googleapis.com/drive/v3/files/'+file+'?alt=media&supportsAllDrives=true',{
    headers:{Authorization:'Bearer '+await access,Range:'bytes='+start+'-'+end},cache:'no-store',signal});
  const cr = upstream.headers.get('content-range');
  const parts = cr?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
  if (upstream.status!==206 || !parts || +parts[1]!==start || +parts[2]>end || +parts[2]<start) {
    await upstream.body?.cancel();
    throw Object.assign(Error('Drive read failed'),{status:[403,404,416,429].includes(upstream.status)?upstream.status:502,
      range:upstream.status===416 && cr});
  }
  return {body:upstream.body,last:+parts[2],size:+parts[3],type:upstream.headers.get('content-type') || ''};
}

/* A long file's index is large, so keep the last two, and the last lessons cut from them, for as long
   as this server lives. Viewers share one read, so it does not stop when one of them leaves. */
const indexes = new Map(), lessons = new Map();
function remember(map, key, most, make) {
  const kept = map.get(key) || make();
  map.delete(key); map.set(key,kept);
  if (map.size > most) map.delete(map.keys().next().value);
  kept.catch(() => { if (map.get(key) === kept) map.delete(key); });
  return kept;
}
// Reading an unusual index can fail in many ways. All of them mean the same thing.
function parse(work) { try { return work(); } catch (e) { throw Object.assign(e,{unsupported:true}); } }
async function loadIndex(file, access) {
  const signal = AbortSignal.timeout(25000);
  const bytes = async (a,b) => Buffer.from(await new Response((await readDrive(file,access,a,b,signal)).body).arrayBuffer());
  const {body,size,type} = await readDrive(file,access,0,4095,signal);
  // Step from box to box until the index. The first ones usually sit together at the start.
  let at = 0, base = 0, near = Buffer.from(await new Response(body).arrayBuffer());
  for (let hop=0; hop<20 && at+16<=size; hop++) {
    if (at+16>base+near.length) { near = await bytes(at,Math.min(at+4095,size-1)); base = at; }
    const p = at-base, short = near.readUInt32BE(p), long = short===1 ? Number(near.readBigUInt64BE(p+8)) : short;
    if (long<8) break;
    if (near.toString('latin1',p+4,p+8)==='moov') {
      if (long>MAX_INDEX) break;
      const index = await bytes(at,at+long-1);
      return {...parse(() => readIndex(index)),size,type};
    }
    at += long;
  }
  throw Object.assign(Error('no usable index'),{unsupported:true});
}
function lessonFile(file, access, from, to) {
  return remember(lessons,[file,from,to].join('|'),24,async () => {
    const index = await remember(indexes,file,2,() => loadIndex(file,access));
    return {...parse(() => cut(index,from,to)),size:index.size,type:index.type};
  });
}
function forget(file) {
  indexes.delete(file);
  for (const key of lessons.keys()) if (key.startsWith(file+'|')) lessons.delete(key);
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
      const query = new URL(req.url,'http://localhost').searchParams;
      const ids = fixed ? [fixed] : query.getAll('asset');
      if (ids.length!==1 || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(ids[0])) return fail(400,'Name one video');
      const asset = findAsset(env,ids[0]);
      // Unknown and unpublished look the same, so a student cannot discover drafts.
      const live = asset?.status === 'published';
      if (!asset || !live && role !== 'owner') return fail(404,'Video not available');
      // part=2922-5040 asks for those seconds as a small file of their own.
      const part = fixed ? null : query.get('part'), span = part?.match(/^(\d{1,6})-(\d{1,6})$/);
      if (part !== null && (!span || +span[1]>=+span[2])) return fail(400,'Invalid part');
      const range = req.headers.range;
      const match = range?.match(/^bytes=(\d+)-(\d*)$/);
      if (range && !match) return fail(416,'Invalid range');
      const chunk = resolveChunkSize(env);
      const start = Number(match?.[1] || 0);
      // Preserve explicit zero end byte (bytes=0-0 must fetch 1 byte, not a full chunk).
      const requestedEnd = match?.[2] ? Number(match[2]) : Infinity;
      const end = method === 'HEAD' ? start : Math.min(requestedEnd,start+chunk-1);
      if (!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<start) return fail(416,'Invalid range');
      const cutting = span && await lessonFile(asset.file,access,+span[1],+span[2]);
      const head = cutting ? cutting.head : Buffer.alloc(0), base = cutting ? cutting.from : 0;
      const whole = cutting && head.length+cutting.to-cutting.from+1;
      if (cutting && start>=whole) { res.setHeader('Content-Range','bytes */'+whole); return fail(416,'Invalid range'); }
      const last = cutting ? Math.min(end,whole-1) : end;
      // The new index comes from memory and everything after it from Drive.
      const own = head.subarray(start,last+1);
      const drive = start+own.length<=last && await readDrive(asset.file,access,
        base+Math.max(0,start-head.length),base+last-head.length,stop.signal);
      if (cutting && drive && drive.size!==cutting.size) { forget(asset.file); await drive.body.cancel(); return fail(502,'The video was replaced'); }
      const size = cutting ? whole : drive.size, type = (drive || cutting).type;
      const sent = drive ? drive.last-base+head.length : last;
      const headers = {'Accept-Ranges':'bytes','Content-Type':/^video\/[\w.+-]+$/.test(type)?type:'video/mp4',
        'Content-Length':sent-start+1,'Content-Range':'bytes '+start+'-'+sent+'/'+size,
        'Server-Timing':'member;dur='+(t1-t0)+';desc='+(cacheHit?'cache':'live')+', drive;dur='+(Date.now()-t1)};
      if (role === 'owner') headers['X-Media-Status'] = live ? 'published' : 'draft';
      if (method==='HEAD') {
        if (drive) await drive.body.cancel();
        delete headers['Content-Range'];
        headers['Content-Length']=String(size);
        res.writeHead(200,headers);
        return res.end();
      }
      // Forward bytes immediately and cancel the upstream reader on disconnect.
      res.writeHead(206,headers);
      if (!drive) return res.end(own);
      if (own.length) res.write(own);
      await pipeline(Readable.fromWeb(drive.body), res);
    } catch (e) {
      if (res.destroyed) return;
      if (res.headersSent) return res.destroy();
      if (e.range) res.setHeader('Content-Range',e.range);
      if (e.status) return fail(e.status,e.message);
      // A damaged or unusual index. The player then asks for the whole file instead.
      if (e.unsupported) return fail(422,'This video cannot be cut');
      return fail(502,'Video service unavailable');
    }
  };
}

createVideoHandler.clearMemberCache = clearMemberCache;
createVideoHandler.DEFAULT_CHUNK = DEFAULT_CHUNK;
createVideoHandler.MEMBER_CACHE_MS = MEMBER_CACHE_MS;
module.exports = createVideoHandler;
