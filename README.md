<div align="center">
  <a href="https://csbs-5th-sem.vercel.app/">
    <img src="assets/brand/wordmark-horizontal.svg" alt="CSBS – 5th Sem" width="420" />
  </a>

  <h3>A unified academic learning platform</h3>
  <p>Syllabus-aligned learning, assessment and progress tracking for<br>Computer Science &amp; Business Systems · Semester V</p>

  [![Live application](https://img.shields.io/badge/Live-Application-E55A38?style=for-the-badge&logo=vercel&logoColor=white)](https://csbs-5th-sem.vercel.app/)
  ![Curriculum](https://img.shields.io/badge/Curriculum-MAKAUT-273341?style=for-the-badge)
  ![Status](https://img.shields.io/badge/Status-Active%20Development-273341?style=for-the-badge)

  ![HTML5](https://img.shields.io/badge/HTML5-242B35?style=flat-square&logo=html5&logoColor=E34F26)
  ![CSS3](https://img.shields.io/badge/CSS3-242B35?style=flat-square&logo=css&logoColor=1572B6)
  ![JavaScript](https://img.shields.io/badge/JavaScript-242B35?style=flat-square&logo=javascript&logoColor=F7DF1E)
  ![Supabase](https://img.shields.io/badge/Supabase-242B35?style=flat-square&logo=supabase&logoColor=3FCF8E)
  ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-242B35?style=flat-square&logo=postgresql&logoColor=white)
  ![Vercel](https://img.shields.io/badge/Vercel-242B35?style=flat-square&logo=vercel&logoColor=white)

  [Live application](https://csbs-5th-sem.vercel.app/) · [Architecture](#architecture) · [Local development](#local-development) · [Documentation](#documentation)
</div>

---

## Overview

**CSBS – 5th Sem** is a multi-user academic platform designed for fifth-semester Computer Science and Business Systems students at Techno Main Salt Lake, following the MAKAUT curriculum.

The platform consolidates structured courses, timestamped video lectures, study materials, assessments, revision and examination preparation into a single workspace. A reusable, data-driven course engine provides a consistent learning experience across subjects, while account-specific progress and role-based access support independent learning and centralized course administration.

## Core capabilities

| Capability | Description |
| :--- | :--- |
| Academic dashboard | Personalized learning recommendations, examination schedules and progress summaries. |
| Guided learning | Chapter-wise curricula, sequential lessons, timestamped video segments and playback resume. |
| Study materials | Subject-linked notes, reference documents and curated supplementary resources. |
| Practice and assessment | Topic-based practice, previous-year questions, chapter assessments and mock examinations where configured. |
| Revision and progress | Scheduled revision checkpoints, weak-area identification, syllabus coverage and assessment history. |
| Practical preparation | Laboratory-specific preparation and completion tracking. |
| Creator Console | Student access management, course readiness, Course Studio, notes publishing and diagnostics. |

## Academic coverage

| Theory subjects | Practical subjects |
| :--- | :--- |
| Computer Networks | Computer Networks Laboratory |
| Database Management Systems | DBMS Laboratory |
| Software Engineering | Software Engineering Laboratory |
| Artificial Intelligence and Machine Learning | |
| Business Strategy | |
| E-Commerce and ERP | |
| Constitution of India | |

All seven theory subjects are registered in the shared course engine. Lecture, resource and assessment coverage varies by subject as academic content is curated and integrated.

## Architecture

```mermaid
flowchart TD
    U[Student / Creator] --> UI[Web application]
    UI --> CE[Universal course engine]
    UI --> AUTH[Supabase Auth]
    UI --> DB[(PostgreSQL)]
    UI --> ST[Supabase Storage]
    CE --> CD[Subject and course definitions]
    CE --> YT[YouTube embedded player]
    CE --> API[Vercel serverless media API]
    API --> GD[Google Drive media]
    AUTH --> DB
```

### Technology stack

| Layer | Implementation |
| :--- | :--- |
| Frontend | HTML5, CSS3 and vanilla JavaScript |
| Application architecture | Modular client-side application with a shared course engine |
| Authentication | Supabase Auth with Google OAuth |
| Database | PostgreSQL through Supabase |
| Authorization | Role-based access and PostgreSQL Row Level Security (RLS) |
| Document storage | Supabase Storage |
| Video delivery | YouTube IFrame integration and serverless Google Drive media delivery |
| Backend services | Node.js serverless functions |
| Deployment | Vercel |
| Testing | Node.js, Playwright and PGlite |

### Course engine

The course engine separates academic content from presentation and playback logic. Subject-specific data defines units, lessons, video segments, resources and assessments, allowing new content to be integrated without building separate learning interfaces for each subject.

The engine supports multiple media sources, segment-level playback boundaries, stable lesson identifiers and persistent learning progress. Course authoring, validation and import utilities support structured content maintenance.

### Access model

| Role | Access |
| :--- | :--- |
| Student | Approved academic content, personal learning progress, assessments and revision. |
| Creator | Academic workspace, personal modules, student access management, course authoring and notes administration. |

Authentication and membership checks govern workspace access. Database policies isolate individual progress records; creator privileges do not grant unrestricted access to student progress data.

## Repository structure

```text
CSBS-5th-sem/
├── api/                  # Serverless media endpoints
├── assets/               # Branding and academic assets
├── css/                  # Shared styles and feature layouts
├── data/
│   ├── courses/          # Course definitions and registry
│   ├── subjects/         # Subject metadata
│   └── study-library/    # Resource registry
├── js/
│   ├── courses/          # Course rendering, media and playback
│   ├── creator/          # Creator Console
│   └── student/          # Student workspace and recommendations
├── supabase/             # Database migrations and setup guides
├── templates/            # Course authoring templates
├── tests/                # Functional and regression tests
├── tools/courses/        # Course validation and import utilities
├── docs/                 # Technical documentation
├── index.html            # Application entry point
└── vercel.json           # Deployment configuration
```

## Local development

### Prerequisites

- Git
- Node.js and npm
- Python 3 (for the optional static development server)

### Setup

```bash
git clone https://github.com/Eiladri/CSBS-5th-sem.git
cd CSBS-5th-sem
npm install
```

### Preview without authentication

```bash
node tests/preview.cjs
```

Open `http://localhost:8080` and select a sample account. The preview uses mock account data rather than the production database.

### Static development server

```bash
python -m http.server 5500
```

Open `http://localhost:5500`. Live authentication and serverless media endpoints require their corresponding service configuration; a static server alone does not reproduce the production environment.

For full integration setup, refer to the [Supabase setup guide](supabase/README.md), [notes setup guide](supabase/NOTES_SETUP.md) and [media configuration guide](docs/MEDIA_SETUP.md). Keep service credentials outside version control and use `.env.example` as a configuration reference.

## Testing

Representative validation and regression commands:

```bash
node tools/courses/validate.cjs
node tests/account-unit.cjs
node tests/courses/validate.cjs
node tests/courses/curriculum.cjs
node tests/courses/youtube-provider.cjs
node tests/courses/creator-console.cjs
```

For browser and database policy tests, install the additional test dependencies:

```bash
npm install --no-save playwright @electric-sql/pglite
npx playwright install chromium
node tests/account-smoke.cjs
node tests/courses/course-browser.cjs
node tests/permissions/rls.cjs
```

## Documentation

| Guide | Description |
| :--- | :--- |
| [Course engine](docs/COURSE_ENGINE.md) | Architecture, learning state and engine behavior |
| [Course authoring](docs/COURSE_AUTHORING.md) | Creating and integrating guided courses |
| [Course schema](docs/COURSE_SCHEMA.md) | Course data structure and field definitions |
| [Curriculum mapping](docs/CURRICULUM_MAPPING.md) | Academic structure and syllabus alignment |
| [Media setup](docs/MEDIA_SETUP.md) | Video delivery and service configuration |
| [Database and authentication](supabase/README.md) | Supabase setup and access policies |
| [Notes setup](supabase/NOTES_SETUP.md) | Document storage and publishing configuration |

## Maintainer

**[Eiladri Kumar Das](https://github.com/Eiladri)**  
B.Tech · Computer Science and Business Systems  
Techno Main Salt Lake

## Rights and attribution

All rights reserved for original project code. Third-party lectures, academic documents and educational resources remain the property of their respective rights holders. Access to the repository does not grant redistribution rights over third-party materials.

---

<div align="center">
  <img src="assets/brand/brand-compact.svg" alt="CSBS" width="48" />
  <p><strong>CSBS – 5th Sem</strong><br>Structured learning. Focused preparation. Measurable progress.</p>
</div>
