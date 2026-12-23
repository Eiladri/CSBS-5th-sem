<div align="center">

# CSBS - 5th Sem

### Academic Preparation Workspace

A structured, personalized learning environment for
**Computer Science and Business Systems · Semester V**

Techno Main Salt Lake · MAKAUT

![Status](https://img.shields.io/badge/Status-In%20Development-F59E0B?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-0.2.0-10B981?style=for-the-badge)
![Semester](https://img.shields.io/badge/Semester-05-6366F1?style=for-the-badge)
![University](https://img.shields.io/badge/University-MAKAUT-2563EB?style=for-the-badge)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

</div>

---

## Overview

CSBS - 5th Sem is an academic preparation platform designed to
centralize semester learning, examination preparation and
individual progress tracking.

Originally developed as a personal academic workspace,
the project is evolving into a multi-user learning platform
for CSBS Semester V students.

## Objectives

- Provide structured, syllabus-aligned learning paths.
- Centralize academic resources and examination materials.
- Reduce the time spent organizing study sessions.
- Track syllabus coverage and conceptual mastery.
- Support systematic revision and examination readiness.

## Features

### Academic Workspace

- Personalized examination dashboard
- Examination countdown
- Daily study planning
- Subject-wise progress tracking
- Practical examination preparation

### Guided Learning

- Chapter-wise learning paths
- Timestamped video lectures
- Curated study materials
- Syllabus mapping
- Sequential lesson progression

### Practice and Assessment

- Previous-year questions
- Topic-wise practice
- Mastery assessments
- Mock examinations
- Revision checkpoints

Feature coverage varies across subjects while development
continues.

## Guided Courses

Every guided course uses the same pages, player and video service. A course is one data file.

| Subject | Status |
|---------|--------|
| Computer Networks | Published |
| Database Management Systems | Draft, visible only to the owner. One lecture; not the full syllabus |
| Other theory subjects | No course yet. Topic lists and practice questions as before |

| Guide | For |
|-------|-----|
| [Adding a course](docs/COURSE_AUTHORING.md) | Ten steps, from a spreadsheet |
| [Setting up videos](docs/MEDIA_SETUP.md) | Google Drive and Vercel settings |
| [Course file format](docs/COURSE_SCHEMA.md) | Every field |
| [How the engine works](docs/COURSE_ENGINE.md) | Design, progress rules, tests |
| [Release and rollback](docs/COURSE_MIGRATION.md) | Moving from the CN-only version |
| [Audit](docs/COURSE_ENGINE_AUDIT.md) | What was found before the change |

## Academic Coverage

| Subject | Category |
|---------|----------|
| Computer Networks | Theory |
| Database Management Systems | Theory |
| Software Engineering | Theory |
| Artificial Intelligence and Machine Learning | Theory |
| Business Strategy | Theory |
| E-Commerce and ERP | Theory |
| Constitution of India | Theory |
| Computer Networks Laboratory | Practical |
| DBMS Laboratory | Practical |
| Software Engineering Laboratory | Practical |

## Learning Workflow

1. Select a subject.
2. Follow the guided learning path.
3. Study the recommended resources.
4. Practise topic-wise questions.
5. Complete assessments.
6. Review weak concepts.
7. Track examination readiness.

## Technology Stack

| Layer | Technology | Status |
|-------|------------|--------|
| Frontend | HTML5 | Existing |
| Styling | CSS3 | Existing |
| Application Logic | JavaScript | Existing |
| Authentication | Supabase Auth with Google | Built, Google keys needed |
| Database | PostgreSQL | Existing |
| Authorization | Row Level Security | Existing |
| Hosting | Vercel | Planned |


## Local Development

Clone the repository and navigate to the project root.

```bash
git clone https://github.com/Eiladri/CSBS-5th-sem.git
cd CSBS-5th-sem
```

Start a local HTTP server using Python.

```bash
python -m http.server 5500
```

Open http://localhost:5500 in your browser.

Alternatively, use the Live Server extension in VS Code.

### Review without signing in

```bash
node tests/preview.cjs
```

Open http://localhost:8080 and choose a sample account. It never contacts the real database.

### Tests

```bash
node tests/account-unit.cjs
npm install --no-save @electric-sql/pglite playwright && npx playwright install chromium
node tests/permissions/rls.cjs
node tests/account-smoke.cjs
node tools/courses/validate.cjs
node tests/courses/validate.cjs
node tests/courses/mp4.cjs
node tests/courses/video-api.cjs
node tests/courses/course-browser.cjs
```

Sign-in and database setup is in [supabase/README.md](supabase/README.md).

## Branching Strategy

| Branch | Purpose |
|--------|---------|
| main | Stable application |
| develop | Active development |
| feature/* | New functionality |
| fix/* | Bug fixes |
| hotfix/* | Urgent production fixes |

## Maintainer

**Eiladri**

B.Tech — Computer Science and Business Systems  
Techno Main Salt Lake

## License

Private repository. All rights reserved for original project code.

Third-party educational resources remain the property
of their respective owners.

---

<div align="center">

**CSBS - 5th Sem**

Personalized learning. Structured preparation. Measurable progress.

</div>
