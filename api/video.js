// Vercel Node function: authenticated multi-asset HTTP 206 video streaming.
// Clients pass a logical asset identifier (?asset=cn-full); provider file IDs never leave the server.
'use strict';

const { pipeline } = require('node:stream/promises');
const { Readable } = require('node:stream');
const { ASSET_ID_PATTERN, resolveMediaAsset, isAssetAuthorized } = require('./_media-registry.js');

const CHUNK = 3 * 1024 * 1024;
const COOKIE_NAME = '__Secure-m9vid';
const COOKIE_SCOPE = 'Path=/api/video; HttpOnly; Secure; SameSite=Strict';
const LEGACY_COOKIE = '__Secure-m9cn';
const PROJECT = 'https://hxeincmtsrjehztwbqjm.supabase.co';

let auth;
async function driveToken(credentials) {
  const { GoogleAuth } = require('google-auth-library');
  auth ||= new GoogleAuth({
    credentials: JSON.parse(credentials),
    scopes: ['https://www.googleapis.com/auth/drive.readonly']
  });
  return auth.getAccessToken();
}

function readCookie(header, name) {
  if (!header) return null;
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return header.match(new RegExp(`(?:^|;\\s*)${escaped}=([\\w.-]+)(?:;|$)`))?.[1] || null;
}

function extractAssetId(req, forcedAssetId) {
  if (forcedAssetId) return forcedAssetId;
  if (req.query?.asset) return String(req.query.asset);
  if (req.url) {
    try {
      return new URL(req.url, 'http://localhost').searchParams.get('asset') || '';
    } catch {
      return '';
    }
  }
  return '';
}

async function handleVideoRequest(req, res, options = {}) {
  const cookieName = options.cookieName || COOKIE_NAME;
  const cookieScope = options.cookieScope || COOKIE_SCOPE;
  const t0 = Date.now();
  const timings = [];

  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const fail = (code, msg) => {
    if (timings.length) res.setHeader('Server-Timing', timings.join(', '));
    return res.status(code).end(msg);
  };

  const method = req.method;
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') {
    return fail(403, 'Same origin required');
  }
  if (method === 'DELETE') {
    res.setHeader('Set-Cookie', `${cookieName}=; Max-Age=0; ${cookieScope}`);
    return res.status(204).end();
  }
  if (!['POST', 'GET', 'HEAD'].includes(method)) return fail(405, 'Unsupported method');

  const token = method === 'POST'
    ? req.headers.authorization?.match(/^Bearer ([\w.-]+)$/)?.[1]
    : (readCookie(req.headers.cookie, cookieName) || readCookie(req.headers.cookie, LEGACY_COOKIE));
  if (!token) return fail(401, 'Sign in again');

  const { GOOGLE_SERVICE_ACCOUNT_JSON: key, SUPABASE_PUBLISHABLE_KEY: apiKey } = process.env;
  const project = process.env.SUPABASE_URL || PROJECT;
  if (!key || !apiKey) return fail(503, 'Missing video configuration');

  try {
    // RLS returns only the caller's own membership row.
    const authStart = Date.now();
    const memberResp = await fetch(`${project}/rest/v1/mission9_members?select=role&limit=1`, {
      headers: { apikey: apiKey, Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    timings.push(`auth;dur=${Date.now() - authStart}`);
    if (!memberResp.ok) return fail(memberResp.status === 401 ? 401 : 502, 'Membership check failed');
    const rows = await memberResp.json();
    if (!rows.length) return fail(403, 'Membership required');
    const role = rows[0].role === 'owner' ? 'owner' : 'student';

    if (method === 'POST') {
      res.setHeader('Set-Cookie', `${cookieName}=${token}; Max-Age=300; ${cookieScope}`);
      res.setHeader('Server-Timing', timings.join(', '));
      return res.status(204).end();
    }

    const assetId = extractAssetId(req, options.forcedAssetId);
    if (!assetId || !ASSET_ID_PATTERN.test(assetId)) return fail(400, 'Valid asset identifier required');

    const regStart = Date.now();
    const asset = await resolveMediaAsset(assetId);
    timings.push(`registry;dur=${Date.now() - regStart}`);
    if (!asset) {
      if (assetId === 'cn-full' && !process.env.CN_DRIVE_FILE_ID) return fail(503, 'Missing video configuration');
      return fail(404, 'Video asset not found');
    }
    if (!isAssetAuthorized(asset, role)) return fail(403, 'Access denied for this asset');
    if (asset.provider !== 'gdrive' || !ASSET_ID_PATTERN.test(asset.providerFileId)) {
      return fail(501, 'Unsupported media provider');
    }

    const range = req.headers.range;
    const match = range?.match(/^bytes=(\d+)-(\d*)$/);
    if (range && !match) return fail(416, 'Invalid range');
    const start = Number(match?.[1] || 0);
    const end = method === 'HEAD' ? start : Math.min(Number(match?.[2] || Infinity), start + CHUNK - 1);
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end < start) return fail(416, 'Invalid range');

    const driveStart = Date.now();
    const access = await driveToken(key);
    const controller = new AbortController();
    const onClose = () => { if (!res.writableEnded) controller.abort(); };
    res.on?.('close', onClose);

    const upstream = await fetch(`https://www.googleapis.com/drive/v3/files/${asset.providerFileId}?alt=media&supportsAllDrives=true`, {
      headers: { Authorization: `Bearer ${access}`, Range: `bytes=${start}-${end}` },
      cache: 'no-store',
      signal: controller.signal
    });
    timings.push(`drive;dur=${Date.now() - driveStart}`);

    const cr = upstream.headers.get('content-range');
    const parts = cr?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
    if (upstream.status !== 206 || !parts || +parts[1] !== start || +parts[2] > end || +parts[2] < start) {
      await upstream.body?.cancel();
      if (upstream.status === 416 && cr) res.setHeader('Content-Range', cr);
      return fail([403, 404, 416, 429].includes(upstream.status) ? upstream.status : 502, 'Drive read failed');
    }

    const length = +parts[2] - start + 1;
    const headers = {
      'Accept-Ranges': 'bytes',
      'Content-Type': asset.mimeType || 'video/mp4',
      'Content-Length': length,
      'Content-Range': cr,
      'Server-Timing': [...timings, `total;dur=${Date.now() - t0}`].join(', ')
    };

    if (method === 'HEAD') {
      await upstream.body.cancel();
      delete headers['Content-Range'];
      headers['Content-Length'] = parts[3];
      res.writeHead(200, headers);
      return res.end();
    }

    // Forward bytes immediately and cancel the upstream reader on disconnect.
    res.writeHead(206, headers);
    await pipeline(Readable.fromWeb(upstream.body), res);
  } catch {
    if (res.destroyed) return;
    if (res.headersSent) return res.destroy();
    return fail(502, 'Video service unavailable');
  }
}

module.exports = async function handler(req, res) {
  return handleVideoRequest(req, res);
};
module.exports.handleVideoRequest = handleVideoRequest;
