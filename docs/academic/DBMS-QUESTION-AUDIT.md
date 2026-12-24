# DBMS (PCC-CSBS502) — Question Bank & PYQ Audit

## 1. Institutional MCQ Extraction & Deduplication

| Metric | Count | Details |
| :--- | ---: | :--- |
| Raw rows across 4 PDFs | **166** | `MCQ SET 1` (50) + `Module 1, 2, 3, 4` (50) + `MCQ SET 2` (33) + `Module 3, 4, 5` (33) |
| Cross-file exact duplicates removed | **83** | `Module 1, 2, 3, 4.pdf` (50) duplicates `MCQ SET 1`; `Module 3, 4, 5.pdf` (33) duplicates `MCQ SET 2` |
| Within-file near-duplicates merged | **1** | `MCQ SET 1` #34 merged into `db-mcq-023` (*undo aborted transaction → Roll back*) |
| **Unique institutional MCQs** | **82** | Compared full normalized question text + all options |

## 2. Answer-Key Verification Status

| Status | Count | Auto-Scored? |
| :--- | ---: | :--- |
| `validated` | **72** | Yes (independently verified against DBMS theory) |
| `suspect-key` | **6** | No (excluded — conflicts with standard DBMS theory) |
| `missing-key` | **2** | No (excluded — no checkmark in source PDF) |
| `ambiguous-multi-mark` | **1** | No (excluded — 2 checkmarks in source PDF) |
| `ambiguous-review` | **1** | No (excluded — ambiguous phrasing) |

### Flagged Items Excluded from Automated Scoring

- **`db-mcq-016`** (Ch 2, `db-l05`, `suspect-key`): *Spurious tuples are generated in ___________* — Source marks Cartesian product; standard DBMS lossy natural join produces spurious tuples (cross product generates all pairs).
- **`db-mcq-029`** (Ch 1, `db-l02`, `ambiguous-multi-mark`): *Which of the following sets should be associated with a weak entity for a weak entity to b* — Source PDF has two checkmarks (Strong Entity Set and Identifying Set).
- **`db-mcq-031`** (Ch 2, `db-l09`, `suspect-key`): *F covers E implies* — Source marks Both (i) and (ii); mathematically "F covers E" means E subseteq F+ (option i), whereas both implies equivalence.
- **`db-mcq-032`** (Ch 1, `db-l02`, `missing-key`): *Additional schema for relationship set is essential for* — No checkmark in source PDF. Awaiting manual review (N:M relationship requires a separate relation schema).
- **`db-mcq-038`** (Ch 2, `db-l10`, `suspect-key`): *Given the relation schema Bank (BankID, AccountNumb, Balance, Customer) with FDs: BankID, * — Source marks BCNF; with FDs {BankID, AccountNumb}->{Balance,Customer} and Customer->BankID, Customer is not a superkey, so highest NF is 3NF.
- **`db-mcq-040`** (Ch 2, `db-l07`, `suspect-key`): *Which one of the following may be specified as a multiple table constraint?* — Source marks UNIQUE; in SQL standard the multiple-table constraint is ASSERTION.
- **`db-mcq-041`** (Ch 2, `db-l07`, `suspect-key`): *What is the name of a trigger that triggers itself?* — Source marks "Triggering trigger"; standard term is cascading/recursive trigger.
- **`db-mcq-042`** (Ch 4, `db-l18`, `suspect-key`): *3 transactions attempt to book seats on a flight that has 12 seats available. The transact* — Source marks 12; serial execution of T1=3, T2=5, T3=7 on 12 seats can sell 8, 10, or 12, and cannot sell 7.
- **`db-mcq-047`** (Ch 2, `db-l07`, `missing-key`): *In SQL, if we apply both where and having after group by then,* — No checkmark in source PDF. Awaiting manual review.
- **`db-mcq-078`** (Ch 3, `db-l15`, `ambiguous-review`): *Consider a B+ tree in which the maximum number of keys in a node is 5, what is the number * — Source marks 2; depends on whether "non-root node" refers to internal node (min=2 for p=6) vs leaf node (min=3).

## 3. Extraction Corrections Applied

- **`S2-15` (MCQ SET 2, pp. 2–3)**: Question stem (*"In immediate update modification protocol,"*) sat at bottom of p. 2 while options `i.–iv.` wrapped to p. 3; restored cleanly.
- **`S1-05`, `S1-41`, `S1-42`, `S1-47`**: Stripped stray trailing OCR metadata (`CO1 BT1`, `BT1,`) from options.
- **No modulo classification**: Removed arbitrary `(i % 6) + 1`; all 82 MCQs classified explicitly by academic content.

## 4. Chapter-Wise MCQ Distribution

| Chapter | Total Unique MCQs | Independently Validated (Assessment Pool) |
| :--- | ---: | ---: |
| Chapter 1 (`db-u1`) | 16 | 14 |
| Chapter 2 (`db-u2`) | 25 | 19 |
| Chapter 3 (`db-u3`) | 10 | 9 |
| Chapter 4 (`db-u4`) | 26 | 25 |
| Chapter 5 (`db-u5`) | 4 | 4 *(limited pool — explicitly disclosed)* |
| Chapter 6 (`db-u6`) | 1 | 1 *(limited pool — explicitly disclosed)* |

## 5. PYQ Integration & Source Classification

- **Exact CSBS PYQs (`PCC-CSBS502`)**: **0** (neither `data/pyq.js` nor `MAKAUT_(15_years)_compressed.pdf` contains an authenticated `PCC-CSBS502` paper).
- **Related MAKAUT PYQs (already in `data/pyq.js`, integrated into Lesson PYQs tab & Mock Papers)**: **65** (Ch1=14, Ch2=22, Ch3=5, Ch4=16, Ch5=4, Ch6=4).
- **`MAKAUT_(15_years)_compressed.pdf`**: **148 pages** total — **46 pages** contain embedded OCR text (`PCC-CS601` 2022–25, `407/2(N)` 2023–24, `EE-604B` 2016–17, `IT-601` 2016–18, `EC-705C` 2014–15, `IT-604` 2013); **102 pages** are image-only scans awaiting manual OCR/review.
- **Zero generated descriptive model answers** anywhere in Practice, PYQs, or Mock Groups B & C.
