# File inventory — CSBS-5th-sem frontend audit

> **Baseline:** `main` @ `9160c50fd0d59390abd09f444315d616f11985b5` (merge of PR #20; PR #21 merge `64ad3b7c6de5ca5624637fc964894710834e372f` is its first parent). Finalization re-check: `origin/main` still equals `9160c50`, so the post-baseline diff is empty and the 204-file tree below is also the current `main` tree. PR #21's 3 changed files (`css/student.css`, `js/creator/console.js`, `tests/courses/creator-console.cjs`) are flagged in their rows.
> **Audit date:** 2026-12-24 (finalized same day). **Method:** `git ls-files` (204 tracked files at baseline) — every file below
> received exactly one classification and one disposition. This inventory lists the **baseline** tree;
> the audit deliverables in this directory are additions of this audit branch and are not counted here.
>
> **How to read "Inspected":** text source files named in `FRONTEND_AUDIT.md` were read in full unless the
> disposition says *(structure)* or *(metadata)*. Binary academic resources (PDFs, fixture MP4s) were
> **asset-only**: size, references and (for images) dimensions were measured, but their academic content
> was not audited, per the brief §2. Nothing in this inventory claims a page-by-page read of a PDF.

## Classification totals

| Class | Files |
|---|---|
| Visual asset | 67 |
| User-facing content / configuration | 34 |
| Testing / validation | 27 |
| Frontend state / interaction logic | 21 |
| Frontend styling | 14 |
| Documentation | 13 |
| Outside direct frontend scope | 7 |
| Backend dependency affecting frontend behaviour | 6 |
| Documentation / academic data | 5 |
| Frontend rendering | 3 |
| Documentation / backend setup | 3 |
| Frontend rendering + interaction logic | 1 |
| User-facing configuration | 1 |
| Testing / backend configuration | 1 |
| Backend/deployment configuration affecting frontend | 1 |

## Disposition legend

- **Inspected** — contents read (in full for the 14 CSS files, all `js/**`, `index.html`, and the course/player path).
- **Inspected (structural)** — parsed/counted programmatically or heading-scanned; representative content read.
- **Inspected (metadata)** — binary asset measured (size/dimensions), references existence-checked.
- **Asset-only** — binary academic/fixture resource; intentionally not content-audited.
- **Excluded** — placeholder or file with no frontend load path; reason stated per row.

## Inventory (204 files)

| # | File | Size / lines | Classification | Disposition | Evidence / note |
|---|---|---|---|---|---|
| 1 | `.env.example` | 405 B / 8 | Outside direct frontend scope (repository/deployment configuration) | Inspected | Inspected; .vercelignore determines what ships. |
| 2 | `.github/ISSUE_TEMPLATE/.gitkeep` | 0 B / binary | Outside direct frontend scope (process) | Excluded — placeholder, reason: no content or behaviour. | Excluded: empty .gitkeep placeholder, no frontend effect. |
| 3 | `.gitignore` | 741 B / 70 | Outside direct frontend scope (repository/deployment configuration) | Inspected | Inspected; .vercelignore determines what ships. |
| 4 | `.vercelignore` | 88 B / 13 | Outside direct frontend scope (repository/deployment configuration) | Inspected | Inspected; .vercelignore determines what ships. |
| 5 | `CHANGELOG.md` | 2,433 B / 70 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/first lines inspected. |
| 6 | `CN_COURSE_README.md` | 4,027 B / 31 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/first lines inspected. |
| 7 | `MULTI_USER_PLAN.md` | 12,422 B / 92 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/first lines inspected. |
| 8 | `README.md` | 5,745 B / 207 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/first lines inspected. |
| 9 | `Start Mission 9.cmd` | 69 B / 5 | Outside direct frontend scope (local dev launcher) | Inspected | serve_course.py read in full; .cmd is a 4-line Windows launcher. |
| 10 | `api/_lib/mp4.js` | 10,947 B / 209 | Backend dependency affecting frontend behaviour | Inspected (structure) — entry points and streaming contract traced from the frontend caller. | Entry points + library heads inspected; behaviour traced via js/courses/media.js. No server code changed. |
| 11 | `api/_lib/video.js` | 13,795 B / 270 | Backend dependency affecting frontend behaviour | Inspected (structure) — entry points and streaming contract traced from the frontend caller. | Entry points + library heads inspected; behaviour traced via js/courses/media.js. No server code changed. |
| 12 | `api/cn.js` | 204 B / 3 | Backend dependency affecting frontend behaviour | Inspected (structure) — entry points and streaming contract traced from the frontend caller. | Entry points + library heads inspected; behaviour traced via js/courses/media.js. No server code changed. |
| 13 | `api/video.js` | 185 B / 3 | Backend dependency affecting frontend behaviour | Inspected (structure) — entry points and streaming contract traced from the frontend caller. | Entry points + library heads inspected; behaviour traced via js/courses/media.js. No server code changed. |
| 14 | `assets/brand/apple-touch-icon.png` | 8,600 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 15 | `assets/brand/brand-compact.svg` | 646 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 16 | `assets/brand/favicon-16x16.png` | 445 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 17 | `assets/brand/favicon-32x32.png` | 801 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 18 | `assets/brand/favicon.svg` | 304 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 19 | `assets/brand/icon-192.png` | 8,959 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 20 | `assets/brand/icon-512.png` | 24,627 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 21 | `assets/brand/og-image.png` | 70,638 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 22 | `assets/brand/wordmark-horizontal.svg` | 731 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 23 | `assets/brand/wordmark-stacked.svg` | 851 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured (PNG IHDR / SVG source read). |
| 24 | `assets/chatgpt.png` | 21,969 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 25 | `assets/claude.png` | 15,073 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 26 | `assets/exam-routine-2027.png` | 134,283 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 27 | `assets/google-drive.png` | 15,064 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 28 | `assets/sigma.png` | 18,538 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 29 | `assets/study-materials/cn/5me-notes.pdf` | 23,697,079 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 30 | `assets/study-materials/cn/chapter-01.pdf` | 3,728,983 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 31 | `assets/study-materials/cn/chapter-02.pdf` | 119,966 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 32 | `assets/study-materials/cn/chapter-03.pdf` | 117,934 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 33 | `assets/study-materials/cn/chapter-04.pdf` | 111,270 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 34 | `assets/study-materials/cn/chapter-05.pdf` | 89,508 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 35 | `assets/study-materials/cn/complete-textbook.pdf` | 2,345,428 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 36 | `assets/study-materials/cn/integrated-chapter-01.pdf` | 122,513 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 37 | `assets/study-materials/cn/integrated-chapter-02.pdf` | 122,589 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 38 | `assets/study-materials/cn/integrated-chapter-03.pdf` | 129,624 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 39 | `assets/study-materials/cn/integrated-chapter-04.pdf` | 115,028 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 40 | `assets/study-materials/cn/integrated-chapter-05.pdf` | 114,754 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 41 | `assets/study-materials/cn/integrated-textbook.pdf` | 274,005 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 42 | `assets/study-materials/cn/official-syllabus.pdf` | 562,535 B / binary | Visual asset (binary academic resource) | Asset-only — binary PDF; presentation/metadata via registry checked, pages not audited. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 43 | `assets/study-materials/cn/resource-audit.md` | 25,325 B / 173 | Visual asset (binary academic resource) | Inspected (metadata) — dimensions/size recorded. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 44 | `assets/study-materials/cn/transcript.txt` | 1,952,882 B / 18081 | Visual asset (binary academic resource) | Inspected (metadata) — dimensions/size recorded. | Asset-only: size + registry-reference checked; PDF page content NOT audited (per brief §2). |
| 45 | `assets/videos/README.txt` | 114 B / 3 | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 46 | `assets/videos/covers/cn-l01-1.jpg` | 122,062 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 47 | `assets/videos/covers/cn-l01-2.jpg` | 122,500 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 48 | `assets/videos/covers/cn-l01-3.jpg` | 139,555 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 49 | `assets/videos/covers/cn-l02-1.jpg` | 140,519 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 50 | `assets/videos/covers/cn-l03-1.jpg` | 148,713 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 51 | `assets/videos/covers/cn-l03-2.jpg` | 150,441 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 52 | `assets/videos/covers/cn-l04-1.jpg` | 118,562 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 53 | `assets/videos/covers/cn-l04-2.jpg` | 120,002 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 54 | `assets/videos/covers/cn-l06-1.jpg` | 149,037 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 55 | `assets/videos/covers/cn-l06-2.jpg` | 146,548 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 56 | `assets/videos/covers/cn-l07-1.jpg` | 150,080 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 57 | `assets/videos/covers/cn-l07-2.jpg` | 150,311 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 58 | `assets/videos/covers/cn-l08-1.jpg` | 119,107 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 59 | `assets/videos/covers/cn-l08-2.jpg` | 156,804 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 60 | `assets/videos/covers/cn-l08-3.jpg` | 156,176 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 61 | `assets/videos/covers/cn-l09-1.jpg` | 140,163 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 62 | `assets/videos/covers/cn-l09-2.jpg` | 148,092 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 63 | `assets/videos/covers/cn-l09-3.jpg` | 125,411 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 64 | `assets/videos/covers/cn-l10-1.jpg` | 138,591 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 65 | `assets/videos/covers/cn-l10-2.jpg` | 129,882 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 66 | `assets/videos/covers/cn-l11-1.jpg` | 148,027 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 67 | `assets/videos/covers/cn-l12-1.jpg` | 132,459 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 68 | `assets/videos/covers/cn-l12-2.jpg` | 151,712 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 69 | `assets/videos/covers/cn-l13-1.jpg` | 121,631 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 70 | `assets/videos/covers/cn-l14-1.jpg` | 146,372 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 71 | `assets/videos/covers/cn-l15-1.jpg` | 157,792 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 72 | `assets/videos/covers/cn-l15-2.jpg` | 122,999 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 73 | `assets/videos/covers/cn-l16-1.jpg` | 122,909 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 74 | `assets/videos/covers/cn-l18-1.jpg` | 142,323 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 75 | `assets/videos/covers/cn-l19-1.jpg` | 129,147 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 76 | `assets/videos/covers/cn-l19-2.jpg` | 119,414 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 77 | `assets/videos/covers/cn-l20-1.jpg` | 126,462 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 78 | `assets/videos/covers/cn-l20-2.jpg` | 129,942 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 79 | `assets/videos/covers/cn-l21-1.jpg` | 123,979 B / binary | Visual asset | Inspected (metadata) — dimensions/size for all covers; approved artwork preserved in all proposals. | All 34 measured: 1280×720 JPEG, 118–158 KB each. Content not re-audited academically. |
| 80 | `assets/youtube.png` | 13,468 B / binary | Visual asset | Inspected (metadata) — dimensions/size recorded. | Dimensions/size measured. |
| 81 | `css/account.css` | 1,414 B / 21 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 82 | `css/base.css` | 19,912 B / 771 | Frontend styling | Inspected | Inspected in full (cascade + token census). Connector-dock generation at lines 761–769 is superseded inside `#tools` by `css/workspace.css` (FE-14). |
| 83 | `css/brand.css` | 6,958 B / 275 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 84 | `css/course.css` | 12,394 B / 159 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 85 | `css/exams.css` | 3,856 B / 70 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 86 | `css/layout.css` | 12,078 B / 176 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 87 | `css/learning-path.css` | 2,445 B / 2 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 88 | `css/motion.css` | 6,724 B / 119 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 89 | `css/notes.css` | 7,550 B / 92 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 90 | `css/pyq.css` | 3,315 B / 52 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 91 | `css/student.css` | 4,753 B / 62 | Frontend styling | Inspected | Inspected in full (cascade + token census). **PR #21 file:** appended `.console-dev-*` Development-card styles at lines 51–61 (2-col → 1-col ≤660px, reduced-motion block) — re-audited FE-25. |
| 92 | `css/study-library.css` | 2,935 B / 3 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 93 | `css/subjects.css` | 2,832 B / 28 | Frontend styling | Inspected | Inspected in full (cascade + token census). |
| 94 | `css/workspace.css` | 6,923 B / 100 | Frontend styling | Inspected | Inspected in full (cascade + token census). Effective connector-dock generation at lines 3–19 (`#tools`-scoped; ≤1190px column, ≤960px second row). |
| 95 | `data/assessments/.gitkeep` | 0 B / binary | User-facing content / configuration | Excluded — placeholder, reason: no content or behaviour. | Structurally inspected (counts/head) — see note column. |
| 96 | `data/courses/BS.js` | 8,040 B / 322 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 97 | `data/courses/CN.js` | 83,713 B / 1905 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 98 | `data/courses/CO.js` | 7,522 B / 294 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 99 | `data/courses/DB.js` | 166,306 B / 6479 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 100 | `data/courses/ERP.js` | 13,958 B / 538 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 101 | `data/courses/ML.js` | 10,935 B / 430 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 102 | `data/courses/SE.js` | 26,983 B / 1141 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 103 | `data/courses/registry.js` | 962 B / 16 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed with a Node defineCourse() stub; lessons/clips/tests counted (see FRONTEND_AUDIT §2.3). Academic wording not rewritten. |
| 104 | `data/dsa.js` | 3,369 B / 15 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Structurally inspected (counts/head) — see note column. |
| 105 | `data/exams.js` | 383 B / 14 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Structurally inspected (counts/head) — see note column. |
| 106 | `data/pyq.js` | 184,341 B / 5748 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Structurally inspected (counts/head) — see note column. |
| 107 | `data/pyqs/.gitkeep` | 0 B / binary | User-facing content / configuration | Excluded — placeholder, reason: no content or behaviour. | Structurally inspected (counts/head) — see note column. |
| 108 | `data/schedule.js` | 15,434 B / 34 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Structurally inspected (counts/head) — see note column. |
| 109 | `data/study-library/registry.js` | 36,645 B / 1055 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Registry parsed (7 subjects, 20 material/topic records sampled); every PDF path existence-checked. |
| 110 | `data/subjects/BS.js` | 229 B / 12 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 111 | `data/subjects/CN.js` | 19,375 B / 619 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 112 | `data/subjects/CO.js` | 229 B / 12 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 113 | `data/subjects/DB.js` | 2,594 B / 65 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 114 | `data/subjects/ERP.js` | 231 B / 12 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 115 | `data/subjects/ML.js` | 229 B / 12 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 116 | `data/subjects/SE.js` | 1,820 B / 32 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 117 | `data/subjects/index.js` | 71 B / 3 | User-facing content / configuration | Inspected (structural) — parsed/counted programmatically; academic prose sampled, not rewritten. | Parsed/sampled; compared against data/courses/ for duplication. |
| 118 | `data/syllabus/.gitkeep` | 0 B / binary | User-facing content / configuration | Excluded — placeholder, reason: no content or behaviour. | Structurally inspected (counts/head) — see note column. |
| 119 | `docs/.gitkeep` | 0 B / binary | Documentation | Excluded — placeholder, reason: no content or behaviour. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 120 | `docs/COURSE_AUTHORING.md` | 3,303 B / 43 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 121 | `docs/COURSE_ENGINE.md` | 5,099 B / 83 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 122 | `docs/COURSE_ENGINE_AUDIT.md` | 2,581 B / 35 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 123 | `docs/COURSE_MIGRATION.md` | 1,627 B / 29 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 124 | `docs/COURSE_SCHEMA.md` | 3,809 B / 77 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 125 | `docs/CURRICULUM_MAPPING.md` | 1,418 B / 39 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 126 | `docs/MEDIA_SETUP.md` | 5,444 B / 88 | Documentation | Inspected (structure) — headings + relevant sections read. | Headings/structure inspected; COURSE_SCHEMA.md used as segment-field authority. |
| 127 | `docs/academic/DBMS-COURSE.json` | 166,165 B / 6477 | Documentation / academic data | Inspected (structure) — headings + relevant sections read. | Listed + sampled. DBMS-COURSE.json is a data export, not shipped UI. |
| 128 | `docs/academic/DBMS-COVERAGE.md` | 10,901 B / 104 | Documentation / academic data | Inspected (structure) — headings + relevant sections read. | Listed + sampled. DBMS-COURSE.json is a data export, not shipped UI. |
| 129 | `docs/academic/DBMS-QUESTION-AUDIT.md` | 5,593 B / 71 | Documentation / academic data | Inspected (structure) — headings + relevant sections read. | Listed + sampled. DBMS-COURSE.json is a data export, not shipped UI. |
| 130 | `docs/academic/DBMS-STUDIO-IMPORT.md` | 8,438 B / 204 | Documentation / academic data | Inspected (structure) — headings + relevant sections read. | Listed + sampled. DBMS-COURSE.json is a data export, not shipped UI. |
| 131 | `docs/academic/DBMS-VIDEO-MAP.csv` | 13,964 B / 40 | Documentation / academic data | Inspected (structure) — headings + relevant sections read. | Listed + sampled. DBMS-COURSE.json is a data export, not shipped UI. |
| 132 | `drafts/courses/BS.js` | 4,751 B / 182 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 133 | `drafts/courses/CO.js` | 4,842 B / 182 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 134 | `drafts/courses/DB.js` | 9,415 B / 204 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 135 | `drafts/courses/ERP.js` | 4,739 B / 182 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 136 | `drafts/courses/ML.js` | 5,827 B / 224 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 137 | `drafts/courses/SE.js` | 5,872 B / 224 | User-facing content / configuration (draft, not deployed) | Inspected | Sizes/headers compared with data/courses/ equivalents; content not shipped. |
| 138 | `index.html` | 8,486 B / 138 | Frontend rendering | Inspected | Entry document; all CSS/JS load order in one file. |
| 139 | `js/account-config.js` | 314 B / 7 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 140 | `js/account.js` | 18,943 B / 275 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 141 | `js/app.js` | 22,603 B / 176 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 142 | `js/brand.js` | 1,428 B / 37 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 143 | `js/connectors.js` | 1,495 B / 6 | Frontend state / interaction logic | Inspected | Inspected in full. Owner-only `renderTools()` (hidden for students and in owner preview via `account.isOwner`); `fallback`===`logo` on all entries (FE-15/FE-26). |
| 144 | `js/continue.js` | 11,897 B / 232 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 145 | `js/courses/media.js` | 8,495 B / 140 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 146 | `js/courses/player.js` | 31,816 B / 720 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 147 | `js/courses/registry.js` | 6,884 B / 122 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 148 | `js/courses/render.js` | 46,743 B / 478 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 149 | `js/creator/console.js` | 22,166 B / 330 | Frontend rendering + interaction logic | Inspected | Inspected in full. **PR #21 file:** Development section at lines 39–60 (GitHub/Vercel cards, hardcoded Vercel slug line 51, inline styles 39/41) — re-audited FE-25. |
| 150 | `js/exams.js` | 6,347 B / 112 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 151 | `js/layout.js` | 4,572 B / 107 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 152 | `js/learning-path.js` | 6,242 B / 25 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 153 | `js/notes.js` | 46,702 B / 1049 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 154 | `js/overview.js` | 3,329 B / 57 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 155 | `js/pyq.js` | 17,591 B / 249 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 156 | `js/services/.gitkeep` | 0 B / binary | Frontend state / interaction logic | Excluded — placeholder, reason: no content or behaviour. | Inspected in full. |
| 157 | `js/start.js` | 49 B / 3 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 158 | `js/student/pages.js` | 8,247 B / 80 | Frontend rendering | Inspected | Inspected in full. |
| 159 | `js/student/plan.js` | 5,732 B / 103 | Frontend rendering | Inspected | Inspected in full. |
| 160 | `js/study-library.js` | 12,139 B / 44 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 161 | `js/subjects.js` | 18,630 B / 139 | Frontend state / interaction logic | Inspected | Inspected in full. |
| 162 | `js/utils/.gitkeep` | 0 B / binary | Frontend state / interaction logic | Excluded — placeholder, reason: no content or behaviour. | Inspected in full. |
| 163 | `manifest.webmanifest` | 445 B / 14 | User-facing configuration (PWA) | Inspected | Inspected in full. |
| 164 | `package.json` | 84 B / 7 | Testing / backend configuration | Inspected | Inspected: only google-auth-library dependency (used by api/tests); no npm scripts. |
| 165 | `serve_course.py` | 2,715 B / 73 | Outside direct frontend scope (local dev launcher) | Inspected | serve_course.py read in full; .cmd is a 4-line Windows launcher. |
| 166 | `supabase/NOTES_SETUP.md` | 4,503 B / 108 | Documentation / backend setup | Inspected (structure) — headings + relevant sections read. | Headings + setup flow inspected. |
| 167 | `supabase/README.md` | 2,026 B / 41 | Documentation / backend setup | Inspected (structure) — headings + relevant sections read. | Headings + setup flow inspected. |
| 168 | `supabase/functions/.gitkeep` | 0 B / binary | Documentation / backend setup | Excluded — placeholder, reason: no content or behaviour. | Headings + setup flow inspected. |
| 169 | `supabase/migrations/20261222214826_mission9_roles.sql` | 5,897 B / 107 | Backend dependency affecting frontend behaviour | Inspected (structure) — schema/policy surface listed; not executed. | Structure inspected (table/policy names); SQL not executed in this audit. |
| 170 | `supabase/migrations/20261224000000_subject_notes.sql` | 6,930 B / 166 | Backend dependency affecting frontend behaviour | Inspected (structure) — schema/policy surface listed; not executed. | Structure inspected (table/policy names); SQL not executed in this audit. |
| 171 | `templates/course/full-course.js` | 3,466 B / 62 | User-facing content / configuration (authoring template) | Inspected | Sampled; not loaded by index.html; excluded from deploy by .vercelignore. |
| 172 | `templates/course/manifest.csv` | 981 B / 5 | User-facing content / configuration (authoring template) | Inspected | Sampled; not loaded by index.html; excluded from deploy by .vercelignore. |
| 173 | `templates/course/media-registry.example.json` | 141 B / 5 | User-facing content / configuration (authoring template) | Inspected | Sampled; not loaded by index.html; excluded from deploy by .vercelignore. |
| 174 | `templates/course/video-only.js` | 644 B / 19 | User-facing content / configuration (authoring template) | Inspected | Sampled; not loaded by index.html; excluded from deploy by .vercelignore. |
| 175 | `tests/account-smoke.cjs` | 6,050 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 176 | `tests/account-unit.cjs` | 7,628 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 177 | `tests/auth/.gitkeep` | 0 B / binary | Testing / validation | Excluded — placeholder, reason: no content or behaviour. | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 178 | `tests/cn-drive.cjs` | 2,191 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 179 | `tests/courses/course-browser.cjs` | 19,242 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 180 | `tests/courses/creator-console.cjs` | 2,514 B / binary | Testing / validation | Inspected | **PR #21 file:** dev-shortcut + owner-guard assertions at lines 39–52; re-run at finalization PASS. Browser tests elsewhere read, not executed (no browser binary). |
| 181 | `tests/courses/curriculum.cjs` | 1,794 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 182 | `tests/courses/dbms-integrated.cjs` | 7,759 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 183 | `tests/courses/mp4.cjs` | 4,966 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 184 | `tests/courses/se-integrated.cjs` | 4,846 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 185 | `tests/courses/validate.cjs` | 7,358 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 186 | `tests/courses/video-api.cjs` | 12,656 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 187 | `tests/courses/youtube-provider.cjs` | 3,210 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 188 | `tests/fixtures/SE.js` | 2,355 B / 26 | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 189 | `tests/fixtures/cn-published-ids.json` | 2,048 B / 178 | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 190 | `tests/fixtures/frames.mp4` | 207,666 B / binary | Testing / validation | Asset-only — test fixture video; size recorded, playback not re-verified (no browser). | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 191 | `tests/fixtures/long.mp4` | 141,927 B / binary | Testing / validation | Asset-only — test fixture video; size recorded, playback not re-verified (no browser). | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 192 | `tests/fixtures/short.mp4` | 253,610 B / binary | Testing / validation | Asset-only — test fixture video; size recorded, playback not re-verified (no browser). | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 193 | `tests/mock-supabase.js` | 5,380 B / 79 | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 194 | `tests/notes-manager.cjs` | 18,549 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 195 | `tests/permissions/rls.cjs` | 7,752 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 196 | `tests/preview.cjs` | 4,212 B / binary | Testing / validation | Inspected | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 197 | `tests/progress/.gitkeep` | 0 B / binary | Testing / validation | Excluded — placeholder, reason: no content or behaviour. | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 198 | `tests/ui/.gitkeep` | 0 B / binary | Testing / validation | Excluded — placeholder, reason: no content or behaviour. | Run where Node-only (results in VISUAL_BASELINE §6); browser tests read, not executed (no browser binary). |
| 199 | `tools/courses/Import course.cmd` | 128 B / 6 | Testing / validation (authoring tooling) | Inspected | Validate/import heads inspected; validate.cjs executed successfully. |
| 200 | `tools/courses/import.cjs` | 12,872 B / binary | Testing / validation (authoring tooling) | Inspected | Validate/import heads inspected; validate.cjs executed successfully. |
| 201 | `tools/courses/validate.cjs` | 15,383 B / binary | Testing / validation (authoring tooling) | Inspected | Validate/import heads inspected; validate.cjs executed successfully. |
| 202 | `updates/README.txt` | 139 B / 2 | Documentation | Inspected | Headings/first lines inspected. |
| 203 | `updates/example-dbms-next-chapter.json` | 104 B / 2 | Outside direct frontend scope | Inspected | Listed; no frontend load path found in index.html. |
| 204 | `vercel.json` | 26 B / 4 | Backend/deployment configuration affecting frontend | Inspected | Inspected (region hnd1 only). |
