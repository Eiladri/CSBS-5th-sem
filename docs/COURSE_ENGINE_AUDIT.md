# Course engine audit

What the site looked like on 23 December 2026 (commit `221e9a0`), before the change. This is why the engine is built the way it is.

## What was tied to Computer Networks

| Area | Finding |
|---|---|
| Pages | `js/cn-course.js` drew every course page with CN names, counts ("three mocks", "50 topics") and PDF paths written into the code. |
| Player | `js/local-video.js` was a good player that only knew CN lessons and one file. |
| Data | `data/cn-course.js`, `cn-mocks.js` and `cn-practice.js` had no version, and segment times were kept apart from the lessons. |
| Backend | `/api/cn` could stream one Drive file. It checked membership, but had no idea of a role or of a second video. |
| Shared pages | 12 files had their own `if (subject === 'CN')` branches: routing, continue learning, daily plan, revision queue, weak areas, results, question links, exams, library, layout, backup and console. |

## What was already sound and was kept

- `st.subjects[subject].courseV2` holds progress per subject. Only the code around it assumed CN.
- Saving, conflict detection, sign-in, database rules and the 900,000-byte save limit.
- Range streaming in pieces of 3 MiB, the five-minute cookie, and Drive access through a service account.
- All academic data. No question, answer, test or PDF was edited.

## Problems found on the way

| Problem | Result |
|---|---|
| The database lets the owner read every member row. A role check without sorting could read a classmate's row and treat the owner as a student. | The endpoint sorts by role. A test covers it. |
| `cn-drive-playback/` was an accidental upload of older copies of five root files. Nothing used it, and it was publicly served. | Removed after comparing the files with Git history. |
| The local server ignored Range requests, so a browser could not jump inside a long lecture. | `serve_course.py` supports ranges. |
| One CN topic (original lecture 02:49:25–02:51:19) matches no lesson segment. | Its printed time is kept. It has no segment link, because guessing one would be wrong. |
| Everything outside `.vercelignore` is public, including `data/`. | Drafts live in `drafts/`, which is not deployed. Drive file IDs stay on the server. |

## DBMS material

The KnowledgeGATE lecture has ten published chapters. Compared with the official PCC-CSBS 502 syllabus, its chapter list does not name 20 of 37 topics, including query processing and optimisation, hashing, all of unit 5 (security) and all of unit 6 (advanced topics). The video's own "95% of syllabus" claim does not hold for MAKAUT.
