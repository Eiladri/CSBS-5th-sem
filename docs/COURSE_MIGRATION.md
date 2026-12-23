# Moving to the course engine

## What moves

Nothing in the database. There is no migration to run, and every student's saved CN progress is read as it is: same place, same IDs.

| Before | Now |
|---|---|
| `js/cn-course.js` | `js/courses/registry.js`, `render.js` |
| `js/local-video.js` | `js/courses/player.js`, `media.js` |
| `data/cn-course.js`, `cn-mocks.js`, `cn-practice.js` | `data/courses/CN.js` |
| `css/cn-course.css` | `css/course.css` |
| `/api/cn` | `/api/video?asset=cn-lecture` |

`/api/cn` still answers, for pages that were open during the update. It runs the same code. It can be deleted a few days after release, together with `tests/cn-drive.cjs`.

## Release

1. Vercel builds a preview for the branch. Sign-in works there only if the preview address is allowed in Supabase and Google; otherwise check after merging.
2. Merge. No new setting is needed for CN.
3. On the live site: open a CN lesson and press Play, reload and continue, then Creator console > Check videos.
4. Open the site as a classmate and confirm that CN progress is unchanged.

## Going back

In Vercel, open the previous deployment and choose **Promote to Production** (instant), or revert the merge in Git. Progress made in the meantime stays valid: the old version ignores the two new fields (`src` and `watched`) and keeps reading the rest. `MEDIA_REGISTRY_JSON` can stay; the old version does not read it.

If a second course was published in between, its progress stays saved and hidden until the engine returns. One limit: the old version refuses to **restore a backup file** that contains another subject's course progress.
