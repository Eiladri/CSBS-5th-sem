# Setting up videos

The site asks for a video by name, such as `db-lecture`. Only the server knows which Drive file that is.

## Settings in Vercel

Project > Settings > Environment Variables. A change takes effect at the next deployment.

| Name | Status | Value |
|---|---|---|
| `SUPABASE_PUBLISHABLE_KEY` | already set | |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | already set | Service account key. Keep it secret |
| `CN_DRIVE_FILE_ID` | already set | The CN lecture. Keep it as it is |
| `MEDIA_REGISTRY_JSON` | **new, needed only for a second video** | All other videos in one value |

```json
{
 "db-lecture": { "file": "DRIVE_FILE_ID", "status": "draft" },
 "ml-lecture": { "file": "ANOTHER_ID", "status": "published" }
}
```

- `draft` or no status: only the owner can play it. `published`: approved classmates can.
- One value holds every video. Vercel allows 64 KB for all variables together, which is hundreds of videos.
- If the value is not valid JSON, those videos stop and CN keeps working. The function log says so.
- An entry called `cn-lecture` takes the place of `CN_DRIVE_FILE_ID`.

## Adding a video

1. Use an ordinary MP4 with H.264 video and AAC audio. A full lecture of any length can stay in one file: the server sends each lesson as a small part of it.
2. Upload it to Drive. Do **not** share it by link.
3. Share it with the service account's address (`client_email` in the key) as **Viewer**.
4. The file ID is the part of the Drive link between `/d/` and `/view`. Put it in `MEDIA_REGISTRY_JSON` with status `draft`.
5. When the course is ready, change `draft` to `published` and publish the course in the same deployment.
6. On the live site open Creator console > **Check videos**. It lists the videos of published courses. A video still marked `draft` is reported as owner only.

Until then, preview the draft course with your own copy of the video in `assets/videos/`.

The check also says **quick start ready** when the server can cut lessons out of the file. If it says **No quick start**, the file plays whole and a long one starts slowly. Rewriting it usually helps: `ffmpeg -i input.mp4 -c copy output.mp4`

## Region

`vercel.json` runs the video service in Tokyo (`hnd1`), next to the Supabase database it checks when opening or renewing a session and on cache misses. If the database moves, change the region with it. The free plan allows one region.

## Messages

| Message | What to do |
|---|---|
| Not in MEDIA_REGISTRY_JSON, or the Drive file is missing | Compare the name with `media` in the course file, then the file ID |
| The service account cannot open this Drive file | Do step 3 |
| Google Drive is limiting requests | Drive has daily limits per file. Wait. If it happens often, Drive is no longer the right host |
| Video settings are missing on the server | Add the settings above and redeploy |

## What the server checks

Signed in → approved member → video exists → published, or the viewer is the owner. Drive IDs, addresses and paths sent by the browser are never used. An approved classmate can still record what they are allowed to watch; no website can prevent that.

## Streaming performance tuning & diagnostics

- **Chunk size (`VIDEO_CHUNK_BYTES`):** `/api/video` streams HTTP `206` ranges immediately in **12 MiB** chunks by default (clamped between `1 MiB` and `32 MiB`), reducing sequential serverless/Supabase/Drive round-trips by 4× compared to 3 MiB. Set `VIDEO_CHUNK_BYTES` in Vercel Environment Variables only if you need to tune for slower or faster connections.
- **Short-lived membership cache:** Approved membership lookups are cached in memory per warm instance for **20 seconds** (keyed by SHA-256 of the JWT, capped below token `exp`) so consecutive range requests skip repeated Supabase calls. `POST /api/video` (open/renew) always checks Supabase live, and `DELETE /api/video` evicts immediately.
- **Inspecting Chrome DevTools:** Check the `Server-Timing` header on `/api/video` responses (`member;dur=…;desc=cache|live, drive;dur=…`).

### Inspecting a large single MP4 (e.g. 2.3 GB / 10.5 h CN lecture)

Run locally where `cn.mp4` is stored:

```bash
# Check bitrate, duration, codecs, and moov atom position
ffprobe -v trace -i assets/videos/cn.mp4 2>&1 | grep -E "type:'(ftyp|moov|mdat)'|Duration:|Video:|Audio:" | head -n 30

# Measure GOP / keyframe spacing (seconds)
ffprobe -v error -select_streams v:0 -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 assets/videos/cn.mp4 | head -n 20
```

`/api/video` includes an on-the-fly MP4 index slicer (`api/_lib/mp4.js`) that serves each lesson (`?part=start-end`) with a compact header so the browser does not download a 10+ hour `moov` atom. If **Check videos** reports `No quick start`, if `moov` appears **after** `mdat`, or if streaming still stalls on the live file, rewrite with fast-start or extract per-lesson clips:

```bash
# Remux whole file with moov at the front (no quality loss)
ffmpeg -i assets/videos/cn.mp4 -c copy -movflags +faststart assets/videos/cn-faststart.mp4

# Extract an individual fast-start segment clip (no re-encode; set start: 0, end: duration, sourceStart, sourceEnd in course data)
ffmpeg -ss 121 -to 569 -i assets/videos/cn.mp4 -c copy -movflags +faststart assets/videos/cn-l01-0.mp4
```

> Extracted clips reduce the `moov` header from ~12–20 MB to ~50–500 KB, eliminating initial seek overhead and enabling near-instant startup on Google Drive.

