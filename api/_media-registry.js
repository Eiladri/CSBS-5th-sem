/* Server-side protected media registry (never served publicly by Vercel: underscore prefix).
 * Resolves logical asset IDs to authorized backend provider identifiers.
 * Priority:
 *   1. Supabase `mission9_media_assets` table (only when SUPABASE_SERVICE_ROLE_KEY is set).
 *   2. Optional JSON map in `process.env.MEDIA_ASSETS_JSON` for zero-migration Drive additions.
 *   3. Legacy `process.env.CN_DRIVE_FILE_ID` mapped to `cn-full` (and alias `cn-lecture`).
 */
'use strict';

const ASSET_ID_PATTERN = /^[\w-]+$/;
const SUPABASE_PROJECT = 'https://hxeincmtsrjehztwbqjm.supabase.co';

function parseEnvRegistry() {
  const map = new Map();
  const raw = process.env.MEDIA_ASSETS_JSON;
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [assetId, entry] of Object.entries(parsed)) {
          if (!ASSET_ID_PATTERN.test(assetId) || !entry || typeof entry !== 'object') continue;
          const fileId = entry.providerFileId || entry.fileId;
          if (!fileId || !ASSET_ID_PATTERN.test(fileId)) continue;
          map.set(assetId, {
            assetId,
            courseId: entry.courseId || '',
            lessonId: entry.lessonId || '',
            provider: entry.provider || 'gdrive',
            providerFileId: fileId,
            mimeType: entry.mimeType || 'video/mp4',
            status: entry.status || 'published',
            accessPolicy: entry.accessPolicy || 'members'
          });
        }
      }
    } catch {
      // Ignore malformed env JSON rather than leaking raw env values.
    }
  }
  const legacyId = process.env.CN_DRIVE_FILE_ID;
  if (legacyId && ASSET_ID_PATTERN.test(legacyId)) {
    const legacyEntry = {
      courseId: 'CN',
      lessonId: '',
      provider: 'gdrive',
      providerFileId: legacyId,
      mimeType: 'video/mp4',
      status: 'published',
      accessPolicy: 'members'
    };
    if (!map.has('cn-full')) map.set('cn-full', { assetId: 'cn-full', ...legacyEntry });
    if (!map.has('cn-lecture')) map.set('cn-lecture', { assetId: 'cn-lecture', ...legacyEntry });
  }
  return map;
}

async function resolveFromSupabase(assetId) {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) return null;
  const project = process.env.SUPABASE_URL || SUPABASE_PROJECT;
  const url = `${project}/rest/v1/mission9_media_assets?asset_id=eq.${encodeURIComponent(assetId)}&select=asset_id,course_id,lesson_id,provider,provider_file_id,mime_type,status,access_policy&limit=1`;
  const resp = await fetch(url, {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
    cache: 'no-store'
  });
  if (!resp.ok) return null;
  const rows = await resp.json();
  const row = rows?.[0];
  if (!row || !row.provider_file_id) return null;
  return {
    assetId: row.asset_id,
    courseId: row.course_id,
    lessonId: row.lesson_id,
    provider: row.provider || 'gdrive',
    providerFileId: row.provider_file_id,
    mimeType: row.mime_type || 'video/mp4',
    status: row.status || 'draft',
    accessPolicy: row.access_policy || 'members'
  };
}

async function resolveMediaAsset(assetId) {
  if (!assetId || typeof assetId !== 'string' || !ASSET_ID_PATTERN.test(assetId)) return null;
  const fromEnv = parseEnvRegistry().get(assetId);
  if (fromEnv) return fromEnv;
  return resolveFromSupabase(assetId);
}

function isAssetAuthorized(asset, role) {
  if (!asset || !role) return false;
  if (asset.status === 'archived') return false;
  if (asset.status === 'draft' && role !== 'owner') return false;
  if (asset.accessPolicy === 'owner' && role !== 'owner') return false;
  return asset.status === 'published' || role === 'owner';
}

module.exports = { ASSET_ID_PATTERN, resolveMediaAsset, isAssetAuthorized, parseEnvRegistry };
