# DBMS (PCC-CSBS502) — Question Bank & 147-Page PYQ Audit (v1.4.0)

## 1. Question Bank Summary

| Category | Count | Details |
| :--- | ---: | :--- |
| Raw institutional MCQ rows (4 PDFs) | **166** | `MCQ SET 1` (50) + `Module 1–4` (50) + `MCQ SET 2` (33) + `Module 3–5` (33) |
| Cross-file exact duplicates removed | **83** | `Module 1–4` & `Module 3–5` are duplicate copies of `MCQ SET 1` & `2` |
| Within-file near-duplicates merged | **1** | `MCQ SET 1` #34 merged into `db-mcq-023` |
| **Unique institutional MCQs** | **82** | Individually inspected across all 82 items |
| Validated institutional keys (scored) | **71** | Excluded from scoring: **11** |
| Original syllabus-aligned practice MCQs | **16** | Clearly labeled `practice-mcq` (Ch 5: 7, Ch 6: 9); **NOT** PYQs |
| **Total MCQs in course bank** | **98** | **87** validated for scoring, **11** excluded |

## 2. Institutional MCQ Verification Breakdown

| Status | Count | Auto-Scored? |
| :--- | ---: | :--- |
| `validated` | **71** | Yes (individually verified) |
| `suspect-key` | **6** | No (excluded — conflicts with DBMS theory) |
| `missing-key` | **2** | No (excluded — no checkmark in PDF) |
| `ambiguous-multi-mark` | **1** | No (excluded — 2 checkmarks in PDF) |
| `ambiguous-review` | **2** | No (excluded — duplicate option / ambiguous wording) |

### Individual Corrections & Excluded Items

- **`db-mcq-044`**: Cleaned stray OCR text `"Zero CO1,"` → `"Zero"`.
- **`db-mcq-063`**: Cleaned wrapped header `"Transaction Execution In immediate update modification protocol,"` → `"Transaction Execution"`.
- **`db-mcq-081`**: Flagged `ambiguous-review` (duplicate option text in source PDF).
- **`db-mcq-016`** (Ch 2, `db-l05`, `suspect-key`): Source marks Cartesian product; standard DBMS lossy natural join produces spurious tuples (cross product generates all pairs).
- **`db-mcq-029`** (Ch 1, `db-l02`, `ambiguous-multi-mark`): Source PDF has two checkmarks (Strong Entity Set and Identifying Set).
- **`db-mcq-031`** (Ch 2, `db-l09`, `suspect-key`): Source marks Both (i) and (ii); mathematically "F covers E" means E subseteq F+ (option i), whereas both implies equivalence.
- **`db-mcq-032`** (Ch 1, `db-l02`, `missing-key`): No checkmark in source PDF. Awaiting manual review (N:M relationship requires a separate relation schema).
- **`db-mcq-038`** (Ch 2, `db-l10`, `suspect-key`): Source marks BCNF; with FDs {BankID, AccountNumb}->{Balance,Customer} and Customer->BankID, Customer is not a superkey, so highest NF is 3NF.
- **`db-mcq-040`** (Ch 2, `db-l07`, `suspect-key`): Source marks UNIQUE; in SQL standard the multiple-table constraint is ASSERTION.
- **`db-mcq-041`** (Ch 2, `db-l07`, `suspect-key`): Source marks "Triggering trigger"; standard term is cascading/recursive trigger.
- **`db-mcq-042`** (Ch 4, `db-l18`, `suspect-key`): Source marks 12; serial execution of T1=3, T2=5, T3=7 on 12 seats can sell 8, 10, or 12, and cannot sell 7.
- **`db-mcq-047`** (Ch 2, `db-l07`, `missing-key`): No checkmark in source PDF. Awaiting manual review.
- **`db-mcq-078`** (Ch 3, `db-l15`, `ambiguous-review`): Source marks 2; depends on whether "non-root node" refers to internal node (min=2 for p=6) vs leaf node (min=3).
- **`db-mcq-081`** (Ch 5, `db-l24`, `ambiguous-review`): Source PDF duplicates option text ("SQL injection is a Code Penetration Technique" appears in both iii and iv); excluded from auto-scoring.

## 3. Chapter-Wise Assessment Pool

| Chapter | Institutional (Total / Validated) | Original Practice (`practice-mcq`) | Chapter Assessment Pool (Scored) |
| :--- | :---: | :---: | ---: |
| Chapter 1 (`db-u1`) | 16 / 14 | 0 | **14** |
| Chapter 2 (`db-u2`) | 25 / 19 | 0 | **19** |
| Chapter 3 (`db-u3`) | 10 / 9 | 0 | **9** |
| Chapter 4 (`db-u4`) | 26 / 25 | 0 | **25** |
| Chapter 5 (`db-u5`) | 4 / 3 | 7 | **10** |
| Chapter 6 (`db-u6`) | 1 / 1 | 9 | **10** |

## 4. Complete 147-Page `MAKAUT_(15_years)_compressed.pdf` OCR Audit

- **All 147 actual pages scanned** (46 embedded-text pages + 101 image-only pages via Tesseract header OCR; page 148 is trailing EOF).
- **Exact `PCC-CSBS502` papers found**: **0** (verified across all 147 pages).
- **Papers identified across compilation**:
  - `CSE / SEM-5 / CS-502`: 2007–08 (`pp. 15–16`), 2009–10 (`pp. 19–26`), 2010–11 (`pp. 27–32`), 2011–12 (`pp. 34–40`), 2012–13 (`pp. 42–44`)
  - `CSE / SEM-6 / CS-601`: 2013 (`pp. 48–51`), 2015 (`pp. 102–105`), 2015–16 (`pp. 52–54, 106–109`), 2016–17 (`pp. 56–62`), 2017–18 (`pp. 63–70`), 2018–19 (`pp. 71–77, 80–86`)
  - `CSE / SEM-6 / PCC-CS601`: 2022–23 (`pp. 6, 13, 78`), 2023–24 (`p. 3`), 2024–25 (`p. 1`)
  - `IT / SEM-6 / IT-601`: 2015–16 (`pp. 95–101`), 2016–17 (`pp. 121–127`), 2017–18 (`pp. 132–135`), 2018–19 (`pp. 87–94`)
  - `IT / SEM-6 / IT-604`: 2013 (`pp. 136–145`)
  - `EE / SEM-6 / EE-604B`: 2016–17 (`pp. 112–120`)
  - `ECE / SEM-7 / EC-705C`: 2014–15 (`pp. 128–131`)
  - `407/2(N)` Intro to DBMS (60 marks): July 2023 (`p. 12`), June 2024 (`pp. 8, 10`)
- **Related MAKAUT PYQs integrated into Lesson PYQs tab & Mock Papers** (from `data/pyq.js`): **65** (Ch1=14, Ch2=22, Ch3=5, Ch4=16, Ch5=4, Ch6=4).

## 5. Provisional Mock Examinations Verification

- **3 mock papers** (`db-mock-1`, `db-mock-2`, `db-mock-3`), labeled `provisional: true`, **70 marks each** (`10×1` Group A objective MCQs + `3×5` Group B ungraded related PYQs + `3×15` Group C ungraded related PYQs). Zero fabricated model answers; objective score tracked separately from ungraded descriptive groups.
