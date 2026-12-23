// Vercel Node function. Only the configured lecture can be requested.
const {pipeline} = require('node:stream/promises');
const {Readable} = require('node:stream');
const CHUNK = 3 * 1024 * 1024;
const cookie = '__Secure-m9cn';
const scope = 'Path=/api/cn; HttpOnly; Secure; SameSite=Strict';
const project = 'https://hxeincmtsrjehztwbqjm.supabase.co';
let auth;
async function driveToken(credentials) {
  const {GoogleAuth} = require('google-auth-library');
  auth ||= new GoogleAuth({credentials:JSON.parse(credentials),
    scopes:['https://www.googleapis.com/auth/drive.readonly']});
  return auth.getAccessToken();
}

module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('X-Content-Type-Options','nosniff');
  const fail = (code,msg) => res.status(code).end(msg);
  const method = req.method;
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')
    return fail(403,'Same origin required');
  if (method === 'DELETE') {
    res.setHeader('Set-Cookie',cookie+'=; Max-Age=0; '+scope);
    return res.status(204).end();
  }
  if (!['POST','GET','HEAD'].includes(method)) return fail(405,'Unsupported method');
  const token = method === 'POST' ? req.headers.authorization?.match(/^Bearer ([\w.-]+)$/)?.[1]
    : req.headers.cookie?.match(/(?:^|;\s*)__Secure-m9cn=([\w.-]+)(?:;|$)/)?.[1];
  if (!token) return fail(401,'Sign in again');
  const {CN_DRIVE_FILE_ID:id, GOOGLE_SERVICE_ACCOUNT_JSON:key, SUPABASE_PUBLISHABLE_KEY:apiKey} = process.env;
  if (!key || !apiKey || !id || !/^[\w-]+$/.test(id)) return fail(503,'Missing video configuration');
  try {
    // RLS permits only the current member's own row.
    const member = await fetch(project+'/rest/v1/mission9_members?select=role&limit=1',{
      headers:{apikey:apiKey,Authorization:'Bearer '+token},cache:'no-store'});
    if (!member.ok) return fail(member.status===401?401:502,'Membership check failed');
    if (!(await member.json()).length) return fail(403,'Membership required');
    if (method === 'POST') {
      res.setHeader('Set-Cookie',cookie+'='+token+'; Max-Age=300; '+scope);
      return res.status(204).end();
    }
    const range = req.headers.range;
    const match = range?.match(/^bytes=(\d+)-(\d*)$/);
    if (range && !match) return fail(416,'Invalid range');
    const start = Number(match?.[1] || 0);
    const end = method === "HEAD" ? start : Math.min(Number(match?.[2] || Infinity),start+CHUNK-1);
    if (!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||end<start) return fail(416,'Invalid range');
    const access = await driveToken(key);
    const upstream = await fetch('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media&supportsAllDrives=true',{
      headers:{Authorization:'Bearer '+access,Range:'bytes='+start+'-'+end},cache:'no-store'});
    const cr = upstream.headers.get('content-range');
    const parts = cr?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
    if (upstream.status!==206 || !parts || +parts[1]!==start || +parts[2]>end || +parts[2]<start) {
      await upstream.body?.cancel();
      if (upstream.status===416 && cr) res.setHeader('Content-Range',cr);
      return fail([403,404,416,429].includes(upstream.status)?upstream.status:502,'Drive read failed');
    }
    const length = +parts[2]-start+1;
    const headers = {'Accept-Ranges':'bytes','Content-Type':'video/mp4','Content-Length':length,'Content-Range':cr};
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
