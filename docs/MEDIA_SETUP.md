# Mission 9+ — Media Delivery & Google Drive Setup

## Overview

Mission 9+ streams protected videos through a single authenticated Vercel Node.js function:

```text
GET  /api/video?asset=<assetId>
HEAD /api/video?asset=<assetId>
POST /api/video              (mints HttpOnly cookie __Secure-m9vid, Max-Age=300)
DELETE /api/video            (clears cookie on sign-out)
```

Legacy `/api/cn` remains as a thin wrapper forwarding to `/api/video` with `asset=cn-full` and cookie `__Secure-m9cn`.

The browser **never** supplies raw Google Drive file IDs, external URLs, or filesystem paths. It sends only a logical `assetId` (`/^[\w-]+$/`).

## Environment Variables (Vercel)

| Variable | Required | Purpose |
|---|---|---|
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Yes | Service account JSON with read-only Google Drive access (`drive.readonly`). |
| `SUPABASE_PUBLISHABLE_KEY` | Yes | Used to verify caller JWTs against `mission9_members` RLS. |
| `CN_DRIVE_FILE_ID` | Legacy CN | Still supported automatically as logical asset `cn-full` (and alias `cn-lecture`). |
| `MEDIA_ASSETS_JSON` | Optional | Server-side JSON map of logical `assetId` → Drive file metadata (zero-migration way to add new videos without adding one env var per clip). |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Required only when resolving assets from the locked-down `public.mission9_media_assets` table. Never expose in client code! |
| `SUPABASE_URL` | Optional | Overrides the default Supabase project URL. |

## Adding New Lecture Videos

### Option A — Quick Environment Map (`MEDIA_ASSETS_JSON`)
Set a single JSON environment variable in Vercel:

```json
{
  "db-l01-1": {
    "courseId": "DB",
    "lessonId": "db-l01",
    "provider": "gdrive",
    "providerFileId": "<DRIVE_FILE_ID>",
    "mimeType": "video/mp4",
    "status": "draft",
    "accessPolicy": "owner"
  }
}
```

Share each Drive file (viewer-only) with the Google service account email.

### Option B — Protected Supabase Table (`mission9_media_assets`)
Apply `supabase/migrations/20261223000000_mission9_media_registry.sql` in the Supabase SQL Editor, set `SUPABASE_SERVICE_ROLE_KEY` in Vercel, and insert rows into `public.mission9_media_assets`. Direct browser access to `mission9_media_assets` is revoked for `public`, `anon`, and `authenticated` so Drive file IDs can never be enumerated from the frontend.

## Naming & Encoding Recommendations

- Full lecture: `<subject>-full` (e.g., `cn-full`, `db-full`)
- Extracted clip: `<lessonId>-<segmentNumber>` (e.g., `db-l01-1`, `db-l01-2`)
- Encode MP4 as **H.264 video + AAC audio** with **fast-start (`moov` atom at beginning)** so browsers begin playback after the first byte range without reading the end of a multi-gigabyte file.

## Performance & Diagnostics

- Responses stream immediately via Node `pipeline(Readable.fromWeb(upstream.body), res)` in 3 MB byte ranges (HTTP `206 Partial Content`).
- `HEAD` performs a 1-byte upstream range probe to return full `Content-Length` without buffering video data.
- `Server-Timing` headers report server-side `auth`, `registry`, `drive`, and `total` durations (no secrets leaked).
- Browser-side telemetry is recorded in `window.MISSION9_MEDIA_METRICS` (or `CoursePlayer.getMetrics()`) with `authMs`, `metadataMs`, `firstFrameMs`, `bufferingCount`, and `errorCount`.
- Next-segment prefetching is conservative (`Range: bytes=0-131071`), skips identical underlying full-length MP4s, and automatically disables itself on `saveData` or `slow-2g`/`2g`/`3g` connections.

## Local Development Playback

On `localhost` or `127.0.0.1` while signed in as Owner, if `course.localVideoPath` exists (e.g. `assets/videos/cn.mp4`), the player reads directly from the local file instead of calling Google Drive.
