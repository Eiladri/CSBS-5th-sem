# DBMS (PCC-CSBS502) — Official Syllabus Coverage Matrix (v1.4.0)

Source: MAKAUT B.Tech CSBS Semester V Syllabus (`sem520.pdf`, pp. 6–7, 2020–21 onward).

## Summary & Honest Disclosures

- **Chapters**: 6 | **Lessons**: 28 (**26 `core`**, **2 `partial`**) | **Segments**: 32 | **Unique verified YouTube sources**: 21 | **Total effective duration**: 51642 s (14.35 hours).
- **Closed gaps in v1.4.0**: `db-l01` (added Gate Smashers DDL/DML/DCL/TCL `vUj-kUEC_oA`, 632 s), `db-l08` (Tech Explainer MySQL/Oracle/SQL Server/IBM DB2 `FsVOYgxSTrM`, 484 s), `db-l20` (added KG1 Ch. 10 validation-based/optimistic CC, 18062–20010 s), `db-l28` (added Gate Smashers OLAP vs OLTP `DeL3dgiy6vk`, 459 s & OLAP Operations `BLqE2EKiAy4`, 499 s).
- **Riti Kumari (`scxc0FXp2rg`, 72,634 s) transcript status**: Pending separate upload from repository owner. Currently mapped strictly to creator-published Chapter 1 (`00:01:51–01:20:27`).
- **Remaining partial lessons (2)**: `db-l26` (Datalog/deductive DB reference `PYNzxHOhAk8` linked; watch-page duration blocked by YouTube `LOGIN_REQUIRED` bot gate) and `db-l28` (Data Mining intro `i8Sm6jkgA98` linked; watch-page duration blocked by YouTube `LOGIN_REQUIRED` bot gate).

## Lesson & Segment Matrix

| Chapter | Lesson ID | Title | Segment(s) | Status | Supporting Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| db-u1 | db-l01 | 1.1 Abstraction, independence, DDL and DML | `scxc0FXp2rg` (00:01:51–01:20:27), `vUj-kUEC_oA` (00:00:00–00:10:32) | `core` | rk1 covers fundamentals, abstraction, schema & 3-tier architecture; Gate Smashers (vUj-kUEC_oA, 632s) closes DDL/DML/DCL/TCL. |
| db-u1 | db-l02 | 1.2 ER modelling | `YRnjGeQbsHQ` (00:21:56–00:50:08) | `core` | Creator-published Chapter 2 of KG1. |
| db-u1 | db-l03 | 1.3 Network, relational and object-oriented models | `49Urokq3k7A` (00:38:11–01:03:45) | `core` | Creator-published section (38:11–01:03:45) of NS1. |
| db-u1 | db-l04 | 1.4 Integrity and data operations | `YTJdBA9wZro` (00:00:00–00:07:13) | `core` | Full verified video (433s) by Gate Smashers. |
| db-u2 | db-l05 | 2.1 Relational algebra | `YRnjGeQbsHQ` (02:49:08–03:14:00) | `core` | Creator-published Chapter 6 of KG1. |
| db-u2 | db-l06 | 2.2 Tuple and domain calculus | `YRnjGeQbsHQ` (04:07:54–04:22:28) | `core` | Creator-published Chapter 8 of KG1. |
| db-u2 | db-l07 | 2.3 SQL3 and SQL operations | `YRnjGeQbsHQ` (03:14:00–04:07:54) | `core` | Creator-published Chapter 7 of KG1. |
| db-u2 | db-l08 | 2.4 MySQL, Oracle, DB2 and SQL Server | `FsVOYgxSTrM` (00:00:00–00:08:04) | `core` | Creator-chaptered comparison covering MySQL (0:00), OracleDB (1:22), SQL Server (2:00) and IBM DB2 (3:52). Telusko (HmwBPO8pxZs) retained as secondary source. |
| db-u2 | db-l09 | 2.5 Dependencies and Armstrong axioms | `FchQ6wZVqsA` (04:42:18–05:14:25) | `core` | Creator-published Chapter 3.2 of KG2. |
| db-u2 | db-l10 | 2.6 Normalization | `FchQ6wZVqsA` (06:34:58–07:11:32) | `core` | Creator-published Chapters 4.1–4.2 of KG2. |
| db-u2 | db-l11 | 2.7 Dependency preservation and lossless decomposition | `FchQ6wZVqsA` (07:11:32–07:56:22) | `core` | Creator-published Chapters 4.3–4.4 of KG2. |
| db-u2 | db-l12 | 2.8 Query evaluation and equivalence | `HUi06Zx9E2Q` (02:31:13–02:41:10) | `core` | Creator-published Section 15 of NS2. |
| db-u2 | db-l13 | 2.9 Join methods and optimization algorithms | `HUi06Zx9E2Q` (02:41:10–02:51:07) | `core` | Creator-published Section 16 of NS2. |
| db-u3 | db-l14 | 3.1 Indices | `FchQ6wZVqsA` (07:56:22–08:43:15) | `core` | Creator-published Chapter 5.1 of KG2. |
| db-u3 | db-l15 | 3.2 B-trees | `FchQ6wZVqsA` (08:43:15–09:31:33) | `core` | Creator-published Chapters 5.2–5.3 of KG2. |
| db-u3 | db-l16 | 3.3 Hashing | `yXK6yYwNJFw` (00:00:00–00:37:28) | `core` | Full verified lecture (2248s) by IIT Madras BS Degree Programme. |
| db-u4 | db-l17 | 4.1 ACID and schedules | `FchQ6wZVqsA` (00:22:44–01:02:10) | `core` | Creator-published Chapters 1.2–1.3 of KG2. |
| db-u4 | db-l18 | 4.2 Serializability | `FchQ6wZVqsA` (01:02:10–02:14:06) | `core` | Creator-published Chapters 1.4–1.6 of KG2. |
| db-u4 | db-l19 | 4.3 Locking and timestamp scheduling | `FchQ6wZVqsA` (02:14:06–03:10:54) | `core` | Creator-published Chapters 1.7–1.8 of KG2. |
| db-u4 | db-l20 | 4.4 Multiversion and optimistic concurrency | `sxabCqWsFHg` (00:00:00–00:38:26), `YRnjGeQbsHQ` (05:01:02–05:33:30) | `core` | MVCC covered by Prof. Dr. Jens Dittrich (2306s); optimistic/validation-based concurrency covered in KG1 Ch. 10 (05:01:02–05:33:30). |
| db-u4 | db-l21 | 4.5 Recovery | `HUi06Zx9E2Q` (03:18:43–03:29:40) | `core` | Creator-published Section 19 of NS2. |
| db-u5 | db-l22 | 5.1 Authentication and authorization | `sTG9nQv1nmw` (00:00:00–00:08:53) | `core` | Full verified video (533s) by Learn Coding. |
| db-u5 | db-l23 | 5.2 DAC, MAC and RBAC | `mkH03RBoHqs` (00:20:46–00:33:19) | `core` | Creator-published Topic 3 (20:46–33:19) of ltb-sec. |
| db-u5 | db-l24 | 5.3 Intrusion detection and SQL injection | `mkH03RBoHqs` (00:33:20–00:55:40) | `core` | Creator-published Topics 4–5 (33:20–55:40) of ltb-sec. |
| db-u6 | db-l25 | 6.1 Object-oriented and object-relational databases | `M9AvE9MEilc` (00:00:00–00:09:24) | `core` | Full verified video (564s) by Simple Digital School. |
| db-u6 | db-l26 | 6.2 Logical and web databases | `CGDll6DHha0` (00:00:00–00:13:12) | `partial` | Web DB covered in embedded lecture (792s); Datalog/deductive DB reference linked (YouTube duration/embed pending manual verification due to bot gate). |
| db-u6 | db-l27 | 6.3 Distributed databases | `iyc_o509bXU` (00:00:00–00:07:08) | `core` | Full verified video (428s) by CodeLucky with 11 creator chapters. |
| db-u6 | db-l28 | 6.4 Warehousing and mining | `NphMcnU8ymU` (00:00:20–00:03:58), `DeL3dgiy6vk` (00:00:00–00:07:39), `BLqE2EKiAy4` (00:00:00–00:08:19) | `partial` | Data warehousing, ETL, OLAP vs OLTP & OLAP ops fully covered (1176s total across 3 Gate Smashers clips); Data Mining intro linked (duration/embed pending manual verification). |
