# DBMS (`PCC-CSBS502`) — Syllabus Coverage & Primary Lecture Remapping (v1.5.0)

Official syllabus: [MAKAUT CSBS Semester V (`sem520.pdf`, pp. 6–7)](https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf).
Primary lecture: **Riti Kumari — Complete DBMS in one shot** (`https://www.youtube.com/watch?v=scxc0FXp2rg`, duration `72,634 s` / `20h 10m 34s`).

## Before vs After (`v1.4.0` → `v1.5.0`)

| Metric | v1.4.0 (`20c5600`) | v1.5.0 (Primary Remapping) |
|---|---|---|
| Total lessons | 28 | 28 (IDs preserved) |
| Lessons mapped to Riti Kumari (`rk1`) | 1 (3.6%) | **15 (53.6%)** |
| Lessons using gap-filling supplements | 27 | **13** |
| Total video segments | 32 | **38** (22 `rk1` + 16 supplements) |
| Unique effective lecture duration | 51,642 s (14h 20m 42s) | **69,551 s (19h 19m 11s)** |
| Riti Kumari unique duration | 4,716 s (1h 18m 36s) | **53,847 s (14h 57m 27s)** |
| Share of lecture time from Riti Kumari | 9.1% | **77.4%** |
| Active media sources | 21 | **13** (8 redundant sources removed) |
| Overlapping playback intervals | 0 | **0** |

### Removed Redundant Sources
- `rk2` (Riti Kumari Day 1 intro — superseded by `rk1`)
- `kg2` (KnowledgeGATE GATE one-shot — all 6 lessons replaced by `rk1`)
- `ns1` (NS Lectures Unit 1 — replaced by `rk1`)
- `gs-ic` (Gate Smashers Integrity Constraints — replaced by `rk1`)
- `gs-sqlcmd` (Gate Smashers SQL commands — replaced by `rk1`)
- `telusko-rdbms` (unused duplicate of `te-rdbms`)
- `gs-hash` (unused duplicate of `iitm-hash`)
- `ddb-vid` (CodeLucky Distributed DB — replaced by `rk1` scaling/replication/sharding/partitioning)

### Excluded Non-Syllabus / Repetitive Sections of `rk1`
- `00:00:02–00:35:29` (`2–2129 s`): Beginner data/information/DB types intro
- `05:41:53–06:06:38` (`20513–21998 s`): Instagram ER walkthrough
- `09:36:57–09:41:09` (`34617–34869 s`): MySQL Server/Workbench installation
- `14:37:17–15:46:41` (`52637–56801 s`): SQL interview / LeetCode marathon
- `18:08:23–18:13:16` (`65303–65596 s`): High-level query optimization tips only
- `19:53:55–20:10:33` (`71635–72633 s`): Brief RBAC/encryption/masking (full DAC/MAC/RBAC & SQLi kept in `ltb-sec`)

## Lesson-by-Lesson Coverage Matrix

| Unit | Lesson | Title | Status | Educator / Source(s) | Exact Timestamps | Duration | Verification Evidence |
|---|---|---|---|---|---|---|---|
| `db-u1` | `db-l01` | 1.1 Abstraction, independence, DDL and DML | ✅ Core | Riti Kumari (`rk1`) | `00:35:30–01:20:27`, `01:34:20–01:44:20`, `09:41:10–09:46:24` | 1h 00m 11s | Transcript-verified |
| `db-u1` | `db-l02` | 1.2 ER modelling | ✅ Core | Riti Kumari (`rk1`) | `03:44:45–05:41:52` | 1h 57m 07s | Transcript-verified |
| `db-u1` | `db-l03` | 1.3 Network, relational and object-oriented models | ✅ Core | Riti Kumari (`rk1`) | `01:20:28–01:34:19`, `06:06:39–06:12:56` | 0h 20m 08s | Transcript-verified |
| `db-u1` | `db-l04` | 1.4 Integrity and data operations | ✅ Core | Riti Kumari (`rk1`) | `02:28:48–03:31:44` | 1h 02m 56s | Transcript-verified |
| `db-u2` | `db-l05` | 2.1 Relational algebra | ✅ Core | KnowledgeGATE by Sanchit Sir (`kg1`) | `02:49:08–03:14:00` | 0h 24m 52s | Metadata/chapter-verified |
| `db-u2` | `db-l06` | 2.2 Tuple and domain calculus | ✅ Core | KnowledgeGATE by Sanchit Sir (`kg1`) | `04:07:54–04:22:28` | 0h 14m 34s | Metadata/chapter-verified |
| `db-u2` | `db-l07` | 2.3 SQL3 and SQL operations | ✅ Core | Riti Kumari (`rk1`) | `09:46:25–10:21:24`, `11:05:35–14:27:32` | 3h 56m 56s | Transcript-verified |
| `db-u2` | `db-l08` | 2.4 MySQL, Oracle, DB2 and SQL Server | ✅ Core | Tech Explainer (`te-rdbms`) | `00:00:00–00:08:04` | 0h 08m 04s | Metadata/chapter-verified |
| `db-u2` | `db-l09` | 2.5 Dependencies and Armstrong axioms | ✅ Core | Riti Kumari (`rk1`) | `06:57:46–07:58:37` | 1h 00m 51s | Transcript-verified |
| `db-u2` | `db-l10` | 2.6 Normalization | ✅ Core | Riti Kumari (`rk1`) | `06:33:32–06:57:45`, `07:58:38–08:34:26`, `08:50:21–08:55:46` | 1h 05m 26s | Transcript-verified |
| `db-u2` | `db-l11` | 2.7 Dependency preservation and lossless decomposition | ✅ Core | Riti Kumari (`rk1`) | `08:34:27–08:50:20`, `09:12:30–09:28:17` | 0h 31m 40s | Transcript-verified |
| `db-u2` | `db-l12` | 2.8 Query evaluation and equivalence | ✅ Core | Nishanth (`ns2`) | `02:31:13–02:41:10` | 0h 09m 57s | Metadata/chapter-verified |
| `db-u2` | `db-l13` | 2.9 Join methods and optimization algorithms | ✅ Core | Nishanth (`ns2`) | `02:41:10–02:51:07` | 0h 09m 57s | Metadata/chapter-verified |
| `db-u3` | `db-l14` | 3.1 Indices | ✅ Core | Riti Kumari (`rk1`) | `18:13:17–18:57:24` | 0h 44m 07s | Transcript-verified |
| `db-u3` | `db-l15` | 3.2 B-trees | ✅ Core | Riti Kumari (`rk1`) | `18:57:25–19:33:58` | 0h 36m 33s | Transcript-verified |
| `db-u3` | `db-l16` | 3.3 Hashing | ✅ Core | IIT Madras - B.S. Degree Programme (`iitm-hash`) | `00:00:00–00:37:28` | 0h 37m 28s | Metadata/chapter-verified |
| `db-u4` | `db-l17` | 4.1 ACID and schedules | ✅ Core | Riti Kumari (`rk1`) | `15:46:42–16:52:22` | 1h 05m 40s | Transcript-verified |
| `db-u4` | `db-l18` | 4.2 Serializability | ✅ Core | Riti Kumari (`rk1`) | `16:52:23–17:25:57` | 0h 33m 34s | Transcript-verified |
| `db-u4` | `db-l19` | 4.3 Locking and timestamp scheduling | ✅ Core | Riti Kumari (`rk1`) | `17:25:58–18:04:33` | 0h 38m 35s | Transcript-verified |
| `db-u4` | `db-l20` | 4.4 Multiversion and optimistic concurrency | ✅ Core | Prof. Dr. Jens Dittrich, Big Data Analytics (`jens-mvcc`), KnowledgeGATE by Sanchit Sir (`kg1`) | `00:00:00–00:38:26`, `05:01:02–05:33:30` | 1h 10m 54s | Metadata/chapter-verified |
| `db-u4` | `db-l21` | 4.5 Recovery | ✅ Core | Riti Kumari (`rk1`) | `18:04:34–18:08:22` | 0h 03m 48s | Transcript-verified |
| `db-u5` | `db-l22` | 5.1 Authentication and authorization | ✅ Core | Learn Coding (`lc-auth`) | `00:00:00–00:08:53` | 0h 08m 53s | Metadata/chapter-verified |
| `db-u5` | `db-l23` | 5.2 DAC, MAC and RBAC | ✅ Core | Learn With Technical Boy (`ltb-sec`) | `00:20:46–00:33:19` | 0h 12m 33s | Metadata/chapter-verified |
| `db-u5` | `db-l24` | 5.3 Intrusion detection and SQL injection | ✅ Core | Learn With Technical Boy (`ltb-sec`) | `00:33:20–00:55:40` | 0h 22m 20s | Metadata/chapter-verified |
| `db-u6` | `db-l25` | 6.1 Object-oriented and object-relational databases | ✅ Core | Simple Digital School (`oodb-vid`) | `00:00:00–00:09:24` | 0h 09m 24s | Metadata/chapter-verified |
| `db-u6` | `db-l26` | 6.2 Logical and web databases | ⚠️ Partial | Data Science World (`webdb-vid`) | `00:00:00–00:13:12` | 0h 13m 12s | Metadata/chapter-verified |
| `db-u6` | `db-l27` | 6.3 Distributed databases | ✅ Core | Riti Kumari (`rk1`) | `19:33:59–19:53:54` | 0h 19m 55s | Transcript-verified |
| `db-u6` | `db-l28` | 6.4 Warehousing and mining | ⚠️ Partial | Gate Smashers (`gs-dw`), Gate Smashers (`gs-olap-vs`), Gate Smashers (`gs-olap-ops`) | `00:00:20–00:03:58`, `00:00:00–00:07:39`, `00:00:00–00:08:19` | 0h 19m 36s | Metadata/chapter-verified |

## Justified Retained Supplementary Lessons (13)

| Lesson | Reason Riti Kumari (`rk1`) is Insufficient | Retained Supplement |
|---|---|---|
| `db-l05` — 2.1 Relational algebra | Riti Kumari does not cover relational algebra operators. | `kg1` |
| `db-l06` — 2.2 Tuple and domain calculus | Riti Kumari does not cover TRC/DRC. | `kg1` |
| `db-l08` — 2.4 MySQL, Oracle, DB2 and SQL Server | Riti Kumari teaches MySQL only; does not compare Oracle, IBM DB2, and SQL Server. | `te-rdbms` |
| `db-l12` — 2.8 Query evaluation and equivalence | Riti Kumari gives only high-level optimization tips (18:08:23–18:13:16); no RA expression evaluation or equivalence rules. | `ns2` |
| `db-l13` — 2.9 Join methods and optimization algorithms | Riti Kumari does not cover join execution methods or cost-based optimization algorithms. | `ns2` |
| `db-l16` — 3.3 Hashing | Riti Kumari does not cover static or dynamic hashing. | `iitm-hash` |
| `db-l20` — 4.4 Multiversion and optimistic concurrency | Riti Kumari explicitly notes (17:34:20–17:34:40) that OCC/MVCC are only briefly defined, not covered in depth. | `jens-mvcc`, `kg1` |
| `db-l22` — 5.1 Authentication and authorization | Riti Kumari covers RBAC/encryption/masking only; no dedicated authentication & authorization framework lesson. | `lc-auth` |
| `db-l23` — 5.2 DAC, MAC and RBAC | Riti Kumari covers RBAC only (19:53:55–19:56:30); omits DAC and MAC. | `ltb-sec` |
| `db-l24` — 5.3 Intrusion detection and SQL injection | Riti Kumari does not cover intrusion detection systems or SQL injection attacks. | `ltb-sec` |
| `db-l25` — 6.1 Object-oriented and object-relational databases | Riti Kumari gives only a brief OODB mention; omits ORDBMS. | `oodb-vid` |
| `db-l26` — 6.2 Logical and web databases | Riti Kumari does not cover logical/deductive databases (Datalog) or web databases. | `webdb-vid` |
| `db-l28` — 6.4 Warehousing and mining | Riti Kumari does not cover data warehousing, ETL, OLAP operations, or data mining. | `gs-dw`, `gs-olap-vs`, `gs-olap-ops` |

## Remaining Partial Syllabus Gaps
- **`db-l26` (Logical & Web Databases)**: Web database lecture embedded (`webdb-vid`); Datalog/deductive DB reference linked externally because YouTube watch-page metadata returned `LOGIN_REQUIRED` in the sandbox.
- **`db-l28` (Data Warehousing & Mining)**: Warehousing, ETL, OLAP vs OLTP, and OLAP operations embedded (`gs-dw`, `gs-olap-vs`, `gs-olap-ops`); data mining video reference linked externally (`LOGIN_REQUIRED` for duration check).
- **`db-l27` (Distributed Databases)**: Scaling, load balancing, replication, sharding/fragmentation, and partitioning are covered by `rk1` (`19:33:59–19:53:54`). Formal distributed transparency and 2PC details remain optional conceptual reading.

## Verification Distinction
- **Transcript-verified (`rk1`, 22 clips / 77.4% of runtime)**: Mapped directly against the complete supplied timestamped transcript (`(0:02)`–`(1210:33)`).
- **Metadata/chapter-verified (16 supplementary clips / 22.6% of runtime)**: Bounds verified against fetched YouTube durations and creator chapters/titles.
- **Live browser playback verification**: Not re-executed inside this headless sandbox after `v1.5.0` remapping; manual preview testing recommended on Vercel Preview before merging PR #15.

## Preserved Assets (Unchanged in v1.5.0)
- All **98 MCQs** (82 institutional: 71 validated / 11 excluded + 16 `practice-mcq`). See [`DBMS-QUESTION-AUDIT.md`](./DBMS-QUESTION-AUDIT.md).
- All **6 quiz-first chapter assessments** (Ch. 5 = 10 scored, Ch. 6 = 10 scored).
- All **3 provisional 70-mark question-only mock examinations**.
- All **Study Library** entries, **4-tab lesson UX**, **Creator Studio**, **auth/account isolation**, **CN**, and other subjects.
