/* Generic multi-asset /api/video endpoint checks (mocked Drive + Supabase, no real network). */
'use strict';

const assert = require('node:assert/strict');
const { Writable } = require('node:stream');
const Module = require('node:module');

const originalLoad = Module._load;
Module._load = function (name, ...args) {
  if (name === 'google-auth-library') {
    return { GoogleAuth: class { async getAccessToken() { return 'fake-drive-token'; } } };
  }
  return originalLoad.call(this, name, ...args);
};

const handler = require('../../api/video.js');

let role = null; // null = unapproved, 'student', 'owner'
let driveStatus = 206;
let lastDriveUrl = '';

global.fetch = async (url, options = {}) => {
  if (url.includes('supabase.co/')) {
    return Response.json(role ? [{ role }] : []);
  }
  lastDriveUrl = url;
  if (options.headers?.Range === 'bytes=0-0' || options.headers?.Range === 'bytes=100-100') {
    const start = Number(options.headers.Range.match(/\d+/)[0]);
    return new Response('x', { status: 206, headers: { 'Content-Range': `bytes ${start}-${start}/200` } });
  }
  return new Response('streamed-bytes', {
    status: driveStatus,
    headers: { 'Content-Range': 'bytes 100-113/200' }
  });
};

async function request(method, query = {}, headers = {}) {
  const qs = new URLSearchParams(query).toString();
  const res = Object.assign(new Writable({
    write(chunk, encoding, done) { this.data = Buffer.concat([this.data || Buffer.alloc(0), chunk]); done(); }
  }), {
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(n) { this.code = n; return this; },
    writeHead(n, h) { this.code = n; Object.assign(this.headers, h); },
    end(data) {
      if (data) this.data = Buffer.isBuffer(data) ? data : Buffer.from(data);
      return Writable.prototype.end.call(this);
    }
  });
  await handler({ method, query, url: '/api/video' + (qs ? '?' + qs : ''), headers }, res);
  return res;
}

(async () => {
  Object.assign(process.env, {
    CN_DRIVE_FILE_ID: 'drive-cn-legacy',
    MEDIA_ASSETS_JSON: JSON.stringify({
      'db-l01-1': { courseId: 'DB', lessonId: 'db-l01', provider: 'gdrive', providerFileId: 'drive-db-clip-1', status: 'published', accessPolicy: 'members' },
      'db-draft': { courseId: 'DB', lessonId: 'db-l02', provider: 'gdrive', providerFileId: 'drive-db-draft', status: 'draft', accessPolicy: 'owner' },
      'old-clip': { courseId: 'CN', provider: 'gdrive', providerFileId: 'drive-old', status: 'archived', accessPolicy: 'members' }
    }),
    GOOGLE_SERVICE_ACCOUNT_JSON: '{}',
    SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_fake'
  });

  const studentCookie = { cookie: '__Secure-m9vid=student-jwt', range: 'bytes=100-' };
  const ownerCookie = { cookie: '__Secure-m9vid=owner-jwt', range: 'bytes=100-' };

  // 1. Anonymous denied
  assert.equal((await request('GET', { asset: 'cn-full' })).code, 401);

  // 2. Unapproved denied
  role = null;
  assert.equal((await request('GET', { asset: 'cn-full' }, studentCookie)).code, 403);

  // 3. Cross-origin rejected
  role = 'student';
  assert.equal((await request('GET', { asset: 'cn-full' }, { ...studentCookie, 'sec-fetch-site': 'cross-site' })).code, 403);

  // 4. POST mints scoped HttpOnly cookie
  const postRes = await request('POST', {}, { authorization: 'Bearer student-jwt' });
  assert.equal(postRes.code, 204);
  assert.match(postRes.headers['Set-Cookie'], /__Secure-m9vid=.*Path=\/api\/video; HttpOnly; Secure; SameSite=Strict/);

  // 5. Invalid / missing / unregistered asset IDs rejected
  assert.equal((await request('GET', {}, studentCookie)).code, 400);
  assert.equal((await request('GET', { asset: '../secret' }, studentCookie)).code, 400);
  assert.equal((await request('GET', { asset: 'arbitrary-drive-id-123' }, studentCookie)).code, 404);

  // 6. Legacy CN_DRIVE_FILE_ID resolves as cn-full with Server-Timing & security headers
  const cnRes = await request('GET', { asset: 'cn-full' }, studentCookie);
  assert.equal(cnRes.code, 206);
  assert.equal(cnRes.data.toString(), 'streamed-bytes');
  assert.ok(lastDriveUrl.includes('/drive-cn-legacy?'));
  assert.equal(cnRes.headers['Cache-Control'], 'private, no-store');
  assert.equal(cnRes.headers['Accept-Ranges'], 'bytes');
  assert.match(cnRes.headers['Server-Timing'], /auth;dur=/);

  // 7. Second subject multi-asset streaming works through exact same endpoint
  const dbRes = await request('GET', { asset: 'db-l01-1' }, studentCookie);
  assert.equal(dbRes.code, 206);
  assert.ok(lastDriveUrl.includes('/drive-db-clip-1?'));

  // 8. HEAD returns full Content-Length
  const headRes = await request('HEAD', { asset: 'db-l01-1' }, studentCookie);
  assert.equal(headRes.code, 200);
  assert.equal(headRes.headers['Content-Length'], '200');

  // 9. Draft asset denied to students, allowed to owners
  assert.equal((await request('GET', { asset: 'db-draft' }, studentCookie)).code, 403);
  role = 'owner';
  const ownerDraft = await request('GET', { asset: 'db-draft' }, ownerCookie);
  assert.equal(ownerDraft.code, 206);
  assert.ok(lastDriveUrl.includes('/drive-db-draft?'));

  // 10. Archived asset denied even to owner
  assert.equal((await request('GET', { asset: 'old-clip' }, ownerCookie)).code, 403);

  // 11. Invalid range returns 416
  assert.equal((await request('GET', { asset: 'cn-full' }, { ...ownerCookie, range: 'bytes=50-10' })).code, 416);

  // 12. DELETE clears cookie
  const delRes = await request('DELETE');
  assert.equal(delRes.code, 204);
  assert.match(delRes.headers['Set-Cookie'], /__Secure-m9vid=; Max-Age=0/);

  console.log('PASS: multi-asset /api/video security, streaming and compatibility checks');
})().catch(e => { console.error(e); process.exitCode = 1; });
