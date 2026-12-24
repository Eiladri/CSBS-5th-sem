/* Database Management Systems (PCC-CSBS502). Format: docs/COURSE_SCHEMA.md
   Check with: node tools/courses/validate.cjs */
defineCourse({
 "schema": 1,
 "id": "db",
 "subject": "DB",
 "version": "1.5.0",
 "title": "Database Management Systems",
 "code": "PCC-CSBS502",
 "source": "Riti Kumari (primary lecture) & verified gap-filling supplements \u00b7 guided course",
 "educators": [
  {
   "id": "rk",
   "name": "Riti Kumari"
  },
  {
   "id": "kg",
   "name": "KnowledgeGATE by Sanchit Sir"
  },
  {
   "id": "nishanth",
   "name": "Nishanth"
  },
  {
   "id": "gs",
   "name": "Gate Smashers"
  },
  {
   "id": "iitm",
   "name": "IIT Madras - B.S. Degree Programme"
  },
  {
   "id": "jens",
   "name": "Prof. Dr. Jens Dittrich, Big Data Analytics"
  },
  {
   "id": "lc",
   "name": "Learn Coding"
  },
  {
   "id": "ltb",
   "name": "Learn With Technical Boy"
  },
  {
   "id": "sds",
   "name": "Simple Digital School"
  },
  {
   "id": "dsw",
   "name": "Data Science World"
  },
  {
   "id": "te",
   "name": "Tech Explainer"
  }
 ],
 "sources": [
  {
   "id": "rk1",
   "kind": "youtube",
   "ref": "scxc0FXp2rg",
   "educator": "rk",
   "title": "Complete DBMS in one shot | Course for Beginners"
  },
  {
   "id": "kg1",
   "kind": "youtube",
   "ref": "YRnjGeQbsHQ",
   "educator": "kg",
   "title": "Complete DBMS Data Base Management System in one shot | Semester Exam"
  },
  {
   "id": "ns2",
   "kind": "youtube",
   "ref": "HUi06Zx9E2Q",
   "educator": "nishanth",
   "title": "DBMS Full Course: SQL, ER, Normalization, B+ Trees, Transactions"
  },
  {
   "id": "iitm-hash",
   "kind": "youtube",
   "ref": "yXK6yYwNJFw",
   "educator": "iitm",
   "title": "L49: Indexing & hashing/4 | static hashing, dynamic hashing"
  },
  {
   "id": "jens-mvcc",
   "kind": "youtube",
   "ref": "sxabCqWsFHg",
   "educator": "jens",
   "title": "Multi-Version Concurrency Control (MVCC)"
  },
  {
   "id": "lc-auth",
   "kind": "youtube",
   "ref": "sTG9nQv1nmw",
   "educator": "lc",
   "title": "DBMS Data Security (Authentication & Authorization)"
  },
  {
   "id": "ltb-sec",
   "kind": "youtube",
   "ref": "mkH03RBoHqs",
   "educator": "ltb",
   "title": "Database Security ONE SHOT | Authorization, DAC, MAC & RBAC, SQL Injection"
  },
  {
   "id": "oodb-vid",
   "kind": "youtube",
   "ref": "M9AvE9MEilc",
   "educator": "sds",
   "title": "Object Relational Database Model"
  },
  {
   "id": "webdb-vid",
   "kind": "youtube",
   "ref": "CGDll6DHha0",
   "educator": "dsw",
   "title": "D46 Web Database and Distributed database"
  },
  {
   "id": "gs-dw",
   "kind": "youtube",
   "ref": "NphMcnU8ymU",
   "educator": "gs",
   "title": "Lec - 2: Introduction to Data Warehouse with Examples"
  },
  {
   "id": "te-rdbms",
   "kind": "youtube",
   "ref": "FsVOYgxSTrM",
   "educator": "te",
   "title": "Every Relational Database Explained in 8 Minutes (MySQL, Oracle, SQL Server, IBM DB2)"
  },
  {
   "id": "gs-olap-vs",
   "kind": "youtube",
   "ref": "DeL3dgiy6vk",
   "educator": "gs",
   "title": "Lec-8: OLAP vs OLTP with Real Life Examples"
  },
  {
   "id": "gs-olap-ops",
   "kind": "youtube",
   "ref": "BLqE2EKiAy4",
   "educator": "gs",
   "title": "Lec-13: OLAP Operations (Slice, Dice, Roll-Up, Drill-Down, Pivot)"
  }
 ],
 "media": {
  "rk1": {
   "title": "Complete DBMS in one shot | Course for Beginners",
   "source": "rk1",
   "provider": "youtube",
   "duration": 72634
  },
  "kg1": {
   "title": "Complete DBMS Data Base Management System in one shot | Semester Exam",
   "source": "kg1",
   "provider": "youtube",
   "duration": 20010
  },
  "ns2": {
   "title": "DBMS Full Course: SQL, ER, Normalization, B+ Trees, Transactions",
   "source": "ns2",
   "provider": "youtube",
   "duration": 15449
  },
  "iitm-hash": {
   "title": "L49: Indexing & hashing/4 | static hashing, dynamic hashing",
   "source": "iitm-hash",
   "provider": "youtube",
   "duration": 2248
  },
  "jens-mvcc": {
   "title": "Multi-Version Concurrency Control (MVCC)",
   "source": "jens-mvcc",
   "provider": "youtube",
   "duration": 2306
  },
  "lc-auth": {
   "title": "DBMS Data Security (Authentication & Authorization)",
   "source": "lc-auth",
   "provider": "youtube",
   "duration": 533
  },
  "ltb-sec": {
   "title": "Database Security ONE SHOT | Authorization, DAC, MAC & RBAC, SQL Injection",
   "source": "ltb-sec",
   "provider": "youtube",
   "duration": 4124
  },
  "oodb-vid": {
   "title": "Object Relational Database Model",
   "source": "oodb-vid",
   "provider": "youtube",
   "duration": 564
  },
  "webdb-vid": {
   "title": "D46 Web Database and Distributed database",
   "source": "webdb-vid",
   "provider": "youtube",
   "duration": 792
  },
  "gs-dw": {
   "title": "Lec - 2: Introduction to Data Warehouse with Examples",
   "source": "gs-dw",
   "provider": "youtube",
   "duration": 342
  },
  "te-rdbms": {
   "title": "Every Relational Database Explained (MySQL, Oracle, SQL Server, DB2)",
   "source": "te-rdbms",
   "provider": "youtube",
   "duration": 484
  },
  "gs-olap-vs": {
   "title": "OLAP vs OLTP with Real Life Examples",
   "source": "gs-olap-vs",
   "provider": "youtube",
   "duration": 459
  },
  "gs-olap-ops": {
   "title": "OLAP Operations with Real Life Examples",
   "source": "gs-olap-ops",
   "provider": "youtube",
   "duration": 499
  }
 },
 "video": "rk1",
 "resources": {
  "syllabus": {
   "title": "Official MAKAUT PCC-CSBS502 Syllabus",
   "label": "Official syllabus (pp. 6\u20137)",
   "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf"
  },
  "riti-oneshot": {
   "title": "Riti Kumari \u2014 Complete DBMS in one shot",
   "label": "Primary lecture (YouTube)",
   "url": "https://youtu.be/scxc0FXp2rg"
  },
  "pyq-compilation": {
   "title": "MAKAUT 15-Year DBMS PYQ Compilation (Google Drive)",
   "label": "MAKAUT PYQ compilation",
   "url": "https://drive.google.com/file/d/1UuxZfpGKGawOPb4sk1JGu33ARQLccse4/view?usp=sharing"
  },
  "datalog-ref": {
   "title": "Ekeeda \u2014 Datalog (Deductive Databases, duration unverified)",
   "label": "Datalog lecture (YouTube)",
   "url": "https://youtu.be/PYNzxHOhAk8"
  },
  "datamining-ref": {
   "title": "The Academician \u2014 Introduction to Data Mining & KDD (duration unverified)",
   "label": "Data Mining intro (YouTube)",
   "url": "https://youtu.be/i8Sm6jkgA98"
  }
 },
 "library": {
  "note": "Authorized external links to official syllabus, primary YouTube lecture, and MAKAUT PYQ compilation. Third-party institutional PDFs are referenced without public redistribution.",
  "links": [
   {
    "to": "syllabus"
   },
   {
    "to": "riti-oneshot"
   },
   {
    "to": "pyq-compilation"
   }
  ]
 },
 "syllabus": {
  "aligned": true,
  "source": "MAKAUT PCC-CSBS 502 (sem520.pdf, pp. 6\u20137)",
  "url": "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf",
  "note": "Mapped against official PCC-CSBS502 syllabus. Partial-coverage items explicitly flagged where supplementary transcripts or lectures are pending.",
  "items": [
   {
    "unit": 1,
    "title": "Data abstraction and data independence",
    "lessons": [
     "db-l01"
    ]
   },
   {
    "unit": 1,
    "title": "DDL and DML",
    "lessons": [
     "db-l01",
     "db-l07"
    ]
   },
   {
    "unit": 1,
    "title": "Entity-relationship model",
    "lessons": [
     "db-l02"
    ]
   },
   {
    "unit": 1,
    "title": "Network, relational and object-oriented data models",
    "lessons": [
     "db-l03"
    ]
   },
   {
    "unit": 1,
    "title": "Integrity constraints and data manipulation operations",
    "lessons": [
     "db-l04"
    ]
   },
   {
    "unit": 2,
    "title": "Relational algebra",
    "lessons": [
     "db-l05"
    ]
   },
   {
    "unit": 2,
    "title": "Tuple and domain relational calculus",
    "lessons": [
     "db-l06"
    ]
   },
   {
    "unit": 2,
    "title": "SQL3, DDL and DML constructs",
    "lessons": [
     "db-l07"
    ]
   },
   {
    "unit": 2,
    "title": "Open source and commercial DBMS: MySQL, Oracle, DB2, SQL Server",
    "lessons": [
     "db-l08"
    ]
   },
   {
    "unit": 2,
    "title": "Domain and data dependency, Armstrong's axioms",
    "lessons": [
     "db-l09"
    ]
   },
   {
    "unit": 2,
    "title": "Normal forms (1NF, 2NF, 3NF, BCNF, 4NF)",
    "lessons": [
     "db-l10"
    ]
   },
   {
    "unit": 2,
    "title": "Dependency preservation and lossless design",
    "lessons": [
     "db-l11"
    ]
   },
   {
    "unit": 2,
    "title": "Evaluation of relational algebra expressions and query equivalence",
    "lessons": [
     "db-l12"
    ]
   },
   {
    "unit": 2,
    "title": "Join strategies and query optimization algorithms",
    "lessons": [
     "db-l13"
    ]
   },
   {
    "unit": 3,
    "title": "Indices (primary, clustered, secondary, multilevel)",
    "lessons": [
     "db-l14"
    ]
   },
   {
    "unit": 3,
    "title": "B-trees and B+ trees",
    "lessons": [
     "db-l15"
    ]
   },
   {
    "unit": 3,
    "title": "Hashing (static and dynamic)",
    "lessons": [
     "db-l16"
    ]
   },
   {
    "unit": 4,
    "title": "ACID property and concurrency control",
    "lessons": [
     "db-l17"
    ]
   },
   {
    "unit": 4,
    "title": "Serializability of scheduling",
    "lessons": [
     "db-l18"
    ]
   },
   {
    "unit": 4,
    "title": "Locking and timestamp based schedulers",
    "lessons": [
     "db-l19"
    ]
   },
   {
    "unit": 4,
    "title": "Multiversion and optimistic concurrency control",
    "lessons": [
     "db-l20"
    ]
   },
   {
    "unit": 4,
    "title": "Database recovery",
    "lessons": [
     "db-l21"
    ]
   },
   {
    "unit": 5,
    "title": "Authentication, authorization and access control",
    "lessons": [
     "db-l22"
    ]
   },
   {
    "unit": 5,
    "title": "DAC, MAC and RBAC models",
    "lessons": [
     "db-l23"
    ]
   },
   {
    "unit": 5,
    "title": "Intrusion detection and SQL injection",
    "lessons": [
     "db-l24"
    ]
   },
   {
    "unit": 6,
    "title": "Object-oriented and object-relational databases",
    "lessons": [
     "db-l25"
    ]
   },
   {
    "unit": 6,
    "title": "Logical databases and web databases",
    "lessons": [
     "db-l26"
    ]
   },
   {
    "unit": 6,
    "title": "Distributed databases",
    "lessons": [
     "db-l27"
    ]
   },
   {
    "unit": 6,
    "title": "Data warehousing and data mining",
    "lessons": [
     "db-l28"
    ]
   }
  ]
 },
 "bankNote": "82 unique institutional MCQs (71 validated, 11 excluded) + 16 clearly labeled original syllabus-aligned practice MCQs (NOT PYQs) to ensure >=10 validated MCQs in every chapter (Ch 5 & Ch 6). Zero generated descriptive answers.",
 "mocksNote": "Three provisional 70-mark question-only mock papers (Group A: 10\u00d71 objective MCQs; Groups B & C: ungraded related MAKAUT PYQs, no generated model answers).",
 "questions": [
  {
   "id": "db-mcq-001",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "Isolation means ______________",
   "options": [
    "Transaction must not interfere with each other",
    "Transaction must interfere with each other",
    "Transaction must be in a consistent state",
    "Transaction must be executed immediately"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#1)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-002",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which of the following given statements possibly contains the error?",
   "options": [
    "select * from EMP where empid = 1003;",
    "select empid from EMP where empid = 1003;",
    "select empid from EMP;",
    "select empid where empid = 1009 and Lastname = \u2018Geller\u2019;"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#2)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-003",
   "kind": "institutional-mcq",
   "unit": 6,
   "lessonId": "db-l25",
   "q": "Object-oriented database is an alternative implementation of _______________ model.",
   "options": [
    "Logical",
    "Cross",
    "Relational",
    "linera"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#3)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-004",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
   "options": [
    "SELECT * FROM EMPINFO ORDER BY age;",
    "SELECT * FROM EMPINFO ORDER age;",
    "SELECT * FROM EMPINFO ORDER BY COLUMN age;",
    "SELECT * FROM EMPINFO SORT BY age;"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#4)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-005",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l01",
   "q": "Which of the following is not the responsibility of DBA?",
   "options": [
    "Network maintenance",
    "Routine maintenance",
    "Schema definition",
    "Authorization for data access"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#5)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-006",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l04",
   "q": "A relation can have only one _______________ key.",
   "options": [
    "Candidate",
    "Primary",
    "Unique",
    "Foreign"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.1 (#7)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-007",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l02",
   "q": "Which of the following shapes represent an entity in an entity set?",
   "options": [
    "Circle",
    "Rectangle",
    "Ellipse",
    "diamond"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#None)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-008",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l01",
   "q": "The overall structure of a database is called _____________",
   "options": [
    "Schema",
    "Instance",
    "Data Dictionary",
    "Data Abstraction"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#8)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-009",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which of the following is the full form of DDL?",
   "options": [
    "Data Definition Language",
    "Data Derivation Language",
    "Detailed Data Language",
    "Dynamic Data Language"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#9)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-010",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l04",
   "q": "Which of the following is used to represent the relationship between tables?",
   "options": [
    "Primary key",
    "Foreign key",
    "Super key",
    "Candidate key"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#10)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-011",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l01",
   "q": "Which one of the following refers to the data about data?",
   "options": [
    "Directory",
    "Sub-data",
    "Meta-data",
    "Data - warehouse"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#11)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-012",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l10",
   "q": "A relation is in 1NF if all of its attributes are ___________.",
   "options": [
    "Multi-valued",
    "Atomic",
    "Non-atomic",
    "Null"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL1"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#12)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-013",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l09",
   "q": "The functional dependencies A->B and DB->C implies ____",
   "options": [
    "DB->A",
    "A->C",
    "DA->C",
    "B->A"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1",
    "CO3"
   ],
   "btl": [
    "BTL1",
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.2 (#14)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-014",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l04",
   "q": "Which of the following refers to the number of tuples in a relation?",
   "options": [
    "Entity",
    "Column",
    "Cardinality",
    "NOTA"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#None)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-015",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l03",
   "q": "Tree structures are used to store data in:",
   "options": [
    "Network model",
    "Hierarchical model",
    "Relational model",
    "Object-oriented model"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#15)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-016",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l05",
   "q": "Spurious tuples are generated in ___________",
   "options": [
    "Equi-join",
    "Theta-join",
    "Cartesian product",
    "Natural join"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks Cartesian product; standard DBMS lossy natural join produces spurious tuples (cross product generates all pairs).",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#16)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-017",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l10",
   "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
   "options": [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#17)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-018",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l05",
   "q": "Relational Algebra is a:",
   "options": [
    "Query language",
    "Procedural language",
    "Non-procedural language",
    "NOTA"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#18)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-019",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l06",
   "q": "Relational Calculus is a:",
   "options": [
    "Query language",
    "Procedural language",
    "Non-procedural language",
    "NOTA"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#19)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-020",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l05",
   "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
   "options": [
    "Select",
    "Project",
    "Union",
    "Intersection"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.3 (#20)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-021",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l10",
   "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
   "options": [
    "3NF",
    "4NF",
    "2NF",
    "BCNF"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#21)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-022",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l04",
   "q": "In which of the following formats is data stored in a database?",
   "options": [
    "Tabular",
    "Diagonal",
    "Columnar",
    "NOTA"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#22)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-023",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "Which of the following is the way to undo the effects of an aborted transaction?",
   "options": [
    "Compensation transaction",
    "Roll back",
    "Recovery",
    "Error control"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#23)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)",
    "MCQ SET 1 (DBMS).pdf p.5 (#34)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-024",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "Commit command can ensure _____________",
   "options": [
    "Atomicity",
    "Consistency",
    "Durability",
    "Isolation"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#24)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-025",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "Serializability of concurrent transactions is ensured by ____________",
   "options": [
    "Locking",
    "Time-stamping",
    "Both (i) and (ii)",
    "NOTA"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#25)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-026",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l05",
   "q": "Which one of the following is a fundamental operation in RA?",
   "options": [
    "Natural Join",
    "Division",
    "Set Intersection",
    "Cross Product"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#26)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-027",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l03",
   "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
   "options": [
    "Relational Schema",
    "Network Schema",
    "Hierarchical Schema",
    "All of these"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.4 (#27)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-028",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which of the following is the full form of TCL?",
   "options": [
    "Ternary Control Language",
    "Transmission Control Language",
    "Transaction Control Language",
    "Transaction Central Language"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#28)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-029",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l02",
   "q": "Which of the following sets should be associated with a weak entity for a weak entity to be meaningful?",
   "options": [
    "Neighbor Set",
    "Strong Entity Set",
    "Owner Set",
    "Identifying Set"
   ],
   "sourceMarked": [
    1,
    3
   ],
   "ans": null,
   "verified": false,
   "verificationStatus": "ambiguous-multi-mark",
   "verificationNote": "Source PDF has two checkmarks (Strong Entity Set and Identifying Set).",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#29)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-030",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l01",
   "q": "A data dictionary does not provide information about",
   "options": [
    "The size of the database",
    "Who owns it",
    "Size of the disk storage device",
    "How data is used"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#30)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-031",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l09",
   "q": "F covers E implies",
   "options": [
    "Every FD in E is also in F+",
    "Every FD of F is also in E+",
    "Both (i) and (ii)",
    "None of these"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks Both (i) and (ii); mathematically \"F covers E\" means E subseteq F+ (option i), whereas both implies equivalence.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#31)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-032",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l02",
   "q": "Additional schema for relationship set is essential for",
   "options": [
    "1:1 relationship",
    "1:N relationship",
    "N:1 relationship",
    "N:M relationship"
   ],
   "sourceMarked": null,
   "ans": null,
   "verified": false,
   "verificationStatus": "missing-key",
   "verificationNote": "No checkmark in source PDF. Awaiting manual review (N:M relationship requires a separate relation schema).",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#32)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-033",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l11",
   "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
   "options": [
    "Lossless-Join Decomposition",
    "Dependency Preserving",
    "Both (i) and (ii)",
    "None of these"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.5 (#33)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-034",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which of the following NOT a DDL statement?",
   "options": [
    "ALTER",
    "DROP",
    "CREATE",
    "SELECT"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.6 (#35)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-035",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which of the following is correct?",
   "options": [
    "An SQL query automatically eliminates duplicates.",
    "An SQL query will not work if there are no indices on the relations.",
    "SQL permits attribute names to be repeated in the same relation.",
    "NOTA"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.6 (#36)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-036",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "In order to permanently remove all the data from the STUDENT table without changing its structure, you need to execute which of the following queries?",
   "options": [
    "DROP TABLE STUDENT;",
    "DELETE ALL FROM STUDENT;",
    "DROP ALL FROM STUDENT;",
    "DELETE FROM STUDENT;"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.6 (#37)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-037",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l01",
   "q": "One of the short-comings of the file system is",
   "options": [
    "Data availability",
    "Fixed records",
    "Sequential records",
    "Lack of security"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.6 (#38)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-038",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l10",
   "q": "Given the relation schema Bank (BankID, AccountNumb, Balance, Customer) with FDs: BankID, AccountNumb -> Balance BankID, AccountNumb -> Customer Customer -> BankID What is the highest normal form for the relation schema Bank?",
   "options": [
    "1NF",
    "2NF",
    "3NF",
    "BCNF"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks BCNF; with FDs {BankID, AccountNumb}->{Balance,Customer} and Customer->BankID, Customer is not a superkey, so highest NF is 3NF.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.6 (#39)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-039",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l02",
   "q": "Which of the following is true?",
   "options": [
    "A super key is always a candidate key.",
    "Every 3NF schema is also in BCNF.",
    "Generalization is a bottom-up design approach.",
    "NOTA."
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#40)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-040",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "Which one of the following may be specified as a multiple table constraint?",
   "options": [
    "UNIQUE",
    "ASSERTION",
    "CHECK",
    "TRIGGER"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks UNIQUE; in SQL standard the multiple-table constraint is ASSERTION.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#41)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-041",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "What is the name of a trigger that triggers itself?",
   "options": [
    "Triggering trigger",
    "Cascading trigger",
    "Mutating trigger",
    "NOTA"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks \"Triggering trigger\"; standard term is cascading/recursive trigger.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#42)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-042",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l18",
   "q": "3 transactions attempt to book seats on a flight that has 12 seats available. The transaction T1 books 3 seats, transaction T2 books 5 seats and transaction T3 books 7 seats. If a schedule that is serializable is executed, the number of seats sold cannot be",
   "options": [
    "7",
    "8",
    "10",
    "12"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": false,
   "verificationStatus": "suspect-key",
   "verificationNote": "Source marks 12; serial execution of T1=3, T2=5, T3=7 on 12 seats can sell 8, 10, or 12, and cannot sell 7.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#43)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-043",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "The concurrency control has the problem of ____________",
   "options": [
    "Lost Update",
    "Dirty Read",
    "Unrepeatable Read",
    "All of these"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#44)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-044",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "NULL stands for ___________",
   "options": [
    "Zero",
    "Garbage",
    "Space",
    "Absence of any value"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1",
    "CO2"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#45)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-045",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "A table joined with itself is called _________________",
   "options": [
    "Join",
    "Outer-join",
    "Self-join",
    "Equi-join"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.7 (#46)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-046",
   "kind": "institutional-mcq",
   "unit": 1,
   "lessonId": "db-l04",
   "q": "Domain can be defined as _______________",
   "options": [
    "Value of a field",
    "Value of a tuple",
    "Value of a table",
    "NOTA"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO1"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.8 (#47)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-047",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l07",
   "q": "In SQL, if we apply both where and having after group by then,",
   "options": [
    "It givers an error",
    "Both are applied on tuples",
    "Where applied on tuples and having on groups",
    "Only one works"
   ],
   "sourceMarked": null,
   "ans": null,
   "verified": false,
   "verificationStatus": "missing-key",
   "verificationNote": "No checkmark in source PDF. Awaiting manual review.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.8 (#48)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-048",
   "kind": "institutional-mcq",
   "unit": 5,
   "lessonId": "db-l22",
   "q": "\u2018Grant\u2019 command is an example of ________________",
   "options": [
    "DDL",
    "DCL",
    "DML",
    "DQL"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO2"
   ],
   "btl": [
    "BTL2"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.8 (#49)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-049",
   "kind": "institutional-mcq",
   "unit": 2,
   "lessonId": "db-l09",
   "q": "In R (A, B, C, D), if we get (AB)+ = {A, B, C, D), then AB is the _______________ key of R.",
   "options": [
    "Primary key",
    "Super key",
    "Candidate key",
    "Foreign key"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO3"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf p.8 (#50)",
    "Module 1, 2, 3, 4.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-050",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "Concurrent processing of transaction will destroy",
   "options": [
    "Consistency",
    "Dependency",
    "Redundancy",
    "Integrity"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#1)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-051",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "The disadvantage of a serial is that",
   "options": [
    "It is time consuming",
    "Does not exploit concurrency",
    "Is consistent",
    "None of these"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#2)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-052",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l18",
   "q": "The instructions of a transaction are executed in _______ manner in a concurrent schedule.",
   "options": [
    "Interleaved",
    "Serial",
    "Overlapped",
    "All of these"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#3)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-053",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l18",
   "q": "Conflict serializability can be tested using a",
   "options": [
    "Bar graph",
    "Pie Chart",
    "Precedence Graph",
    "State Chart Diagram"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#4)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-054",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "Serializability can be implemented using",
   "options": [
    "Locks",
    "Indices",
    "Views",
    "Schedules"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#5)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-055",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "If a transaction acquires a lock on a data item in X-mode, other transaction can perform",
   "options": [
    "Read",
    "Write",
    "Modify",
    "None"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#6)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-056",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "What is the first phase of 2PL?",
   "options": [
    "Lock",
    "Unlock",
    "Upgrade",
    "Downgrade"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.1 (#7)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-057",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "In graph based locking protocols, what data structure is used?",
   "options": [
    "Arbitrary graph",
    "Tree",
    "Arrays",
    "Stacks"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#8)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-058",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "Each data item will have how many time-stamps?",
   "options": [
    "2",
    "3",
    "4",
    "0"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#9)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-059",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "A transaction is a",
   "options": [
    "set of programs",
    "set of instructions that can access and modify data",
    "set of data locks",
    "set of SQL operations"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#10)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-060",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "Stable storage means",
   "options": [
    "Strong data on disk",
    "Strong data on tape",
    "Stored data in a book",
    "Stored on more than one storage media"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#11)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-061",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "When will a transaction ensure DB consistency?",
   "options": [
    "Before and after execution of a transaction",
    "During the execution of a transaction",
    "Both (a) and (b)",
    "None of these"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#12)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-062",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l17",
   "q": "A transaction which is completely and successfully executed is known as _______________",
   "options": [
    "Committed",
    "Roll Back",
    "Aborted",
    "Started"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#13)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-063",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "The \u2018undo\u2019 and \u2018redo\u2019 operations are adopted in:",
   "options": [
    "Log-based Recovery",
    "Shadow Paging",
    "Locking",
    "Transaction Execution"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#15)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-064",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "In immediate update modification protocol,",
   "options": [
    "Only undo is necessary",
    "Redo is sufficient",
    "Both are needed",
    "None of these"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.2 (#15)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-065",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "Old value of the data item is necessary in case of",
   "options": [
    "Deferred Update",
    "Immediate Update",
    "Shadow Paging",
    "Log-based recovery"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.3 (#16)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-066",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "Shadow paging technique",
   "options": [
    "Needs to maintain a log",
    "No log is required",
    "It is optional to have a log",
    "None of these"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.3 (#17)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-067",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l21",
   "q": "Shadow paging needs ______________ no. of page tables.",
   "options": [
    "2",
    "3",
    "4",
    "1"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.3 (#18)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-068",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l19",
   "q": "Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlocks? I. 2PL II. Time-Stamp based Locking Protocol",
   "options": [
    "Only I",
    "Only II",
    "Both I and II",
    "Neither I or II"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.3 (#19)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-069",
   "kind": "institutional-mcq",
   "unit": 4,
   "lessonId": "db-l18",
   "q": "Which of the following scenarios may lead to an irrecoverable error in a DBMS?",
   "options": [
    "A transaction writes a data item after it is read by an uncommitted transaction",
    "A transaction reads a data item after it is read by an uncommitted transaction",
    "A transaction reads a data item after it is written by an committed transaction",
    "A transaction reads a data item after it is written by an uncommitted transaction"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL2",
    "BTL3"
   ],
   "pdfModule": 4,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.3 (#20)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-070",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "A file normally contains records pertaining to a single",
   "options": [
    "DB",
    "Tuple",
    "Table",
    "Index"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#21)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-071",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "Block size on disk and buffer size in main memory are",
   "options": [
    "Same and fixed",
    "Same and can vary",
    "Different and fixed",
    "Different and varying"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#22)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-072",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "Input and output between disk and RAM is in terms of",
   "options": [
    "Table",
    "Entire DB",
    "Block that contain contains the data",
    "Files containing data"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#23)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-073",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "Defining data structures to store records into a file is the job of a",
   "options": [
    "File manager",
    "Buffer manager",
    "Disk manager",
    "Block manager"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#24)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-074",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l16",
   "q": "Hashing technique is alternative to",
   "options": [
    "Normalization",
    "Buffering",
    "Indexing",
    "Querying"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#25)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-075",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l16",
   "q": "The following hashing scheme needs a directory structure",
   "options": [
    "Linear",
    "Extendible",
    "Internal",
    "Direct Hashing"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#26)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-076",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l16",
   "q": "When two records are hashed to the same address it is known as",
   "options": [
    "Match",
    "Collision",
    "Clash",
    "Coincidence"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.4 (#27)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-077",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "A clustering index is defined on the fields which are of the type",
   "options": [
    "Non-key and ordering",
    "Non-key and non-ordering",
    "Key and ordering",
    "Key and non-ordering"
   ],
   "sourceMarked": 0,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#28)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-078",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l15",
   "q": "Consider a B+ tree in which the maximum number of keys in a node is 5, what is the number of keys in any non-root node?",
   "options": [
    "1",
    "2",
    "3",
    "4"
   ],
   "sourceMarked": 1,
   "ans": 1,
   "verified": false,
   "verificationStatus": "ambiguous-review",
   "verificationNote": "Source marks 2; depends on whether \"non-root node\" refers to internal node (min=2 for p=6) vs leaf node (min=3).",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#29)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-079",
   "kind": "institutional-mcq",
   "unit": 3,
   "lessonId": "db-l14",
   "q": "An index is clustered if",
   "options": [
    "It is on a set of fields that form a candidate key",
    "It is on a set of fields that include a primary key",
    "The data records of the file are organized in the same order as the data entries of the index",
    "The data records of the file are not organized in the same order as the data entries of the index"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO4"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#30)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-080",
   "kind": "institutional-mcq",
   "unit": 5,
   "lessonId": "db-l24",
   "q": "How can we prevent SQL injection attacks?",
   "options": [
    "We should predefine the input type, input field and length of the user data to validate the input for user authentication",
    "Access privileges should be restricted for the users",
    "Administrator accounts should not be used",
    "All of these"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#31)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-081",
   "kind": "institutional-mcq",
   "unit": 5,
   "lessonId": "db-l24",
   "q": "Which of the following statements is true about SQL injection?",
   "options": [
    "SQL injection is an Object Penetration Technique",
    "SQL injection is a Function Penetration Technique",
    "SQL injection is a Code Penetration Technique",
    "SQL injection is a Code Penetration Technique"
   ],
   "sourceMarked": 2,
   "ans": 2,
   "verified": false,
   "verificationStatus": "ambiguous-review",
   "verificationNote": "Source PDF duplicates option text (\"SQL injection is a Code Penetration Technique\" appears in both iii and iv); excluded from auto-scoring.",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#32)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-mcq-082",
   "kind": "institutional-mcq",
   "unit": 5,
   "lessonId": "db-l24",
   "q": "Which of the following is true about the type of SQL Injection attack?",
   "options": [
    "Install malicious program",
    "Export valuable data",
    "Get user login detail",
    "All of the above"
   ],
   "sourceMarked": 3,
   "ans": 3,
   "verified": true,
   "verificationStatus": "validated",
   "verificationNote": "Source checkmark independently verified against DBMS syllabus/theory.",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "MCQ SET 2 (DBMS).pdf p.5 (#33)",
    "Module 3, 4, 5.pdf (duplicate copy)"
   ],
   "sourceCategory": "institutional-mcq"
  },
  {
   "id": "db-prac-c5-01",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l22",
   "q": "Which security mechanism verifies the claimed identity of a database user before granting a session?",
   "options": [
    "Authorization",
    "Authentication",
    "Encryption",
    "Normalization"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-02",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l22",
   "q": "In SQL, which command removes a previously granted privilege from a user or role?",
   "options": [
    "DELETE",
    "DROP",
    "REVOKE",
    "ROLLBACK"
   ],
   "sourceMarked": null,
   "ans": 2,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-03",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l23",
   "q": "In Discretionary Access Control (DAC), who primarily decides which users receive access rights to a database object?",
   "options": [
    "The security clearance engine only",
    "The owner of the object",
    "An external firewall",
    "The operating system kernel only"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-04",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l23",
   "q": "Which access control model assigns security labels (such as Top Secret or Confidential) to both subjects and objects and enforces central policy rules?",
   "options": [
    "DAC",
    "MAC",
    "RBAC",
    "ACID"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-05",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l23",
   "q": "In Role-Based Access Control (RBAC), permissions are directly assigned to:",
   "options": [
    "Individual tables only",
    "Roles rather than individual users",
    "Physical disk blocks",
    "Network subnets"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-06",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l24",
   "q": "Which coding practice is the most effective primary defense against SQL injection attacks?",
   "options": [
    "Storing passwords in plaintext",
    "Parameterized queries (prepared statements)",
    "Concatenating raw user input into SQL strings",
    "Disabling database authentication"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c5-07",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 5,
   "lessonId": "db-l24",
   "q": "What is the main purpose of a database Intrusion Detection System (IDS)?",
   "options": [
    "Compress transaction logs",
    "Detect anomalous or unauthorized access patterns and potential attacks",
    "Normalize relational schemas",
    "Compute attribute closures"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO5"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 5,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-01",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l25",
   "q": "In an Object-Oriented Database (OODB), every object is uniquely identified across its lifetime by an immutable:",
   "options": [
    "Foreign key only",
    "Object Identifier (OID)",
    "Hash bucket",
    "Check digit"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-02",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l25",
   "q": "An Object-Relational DBMS (ORDBMS) primarily extends a relational database with:",
   "options": [
    "No query language",
    "Object-oriented features such as complex types, inheritance and user-defined methods",
    "Only flat text files",
    "Removal of ACID transactions"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-03",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l26",
   "q": "Which declarative query language is specifically associated with deductive (logical) databases using facts and rules?",
   "options": [
    "HTML",
    "Datalog",
    "CSS",
    "JSON Schema"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-04",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l26",
   "q": "In a typical three-tier web database architecture, which layer mediates HTTP requests and executes business logic between the browser and DBMS?",
   "options": [
    "Physical disk layer",
    "Application / Web server tier",
    "B-tree index leaf layer",
    "RAID controller"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-05",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l27",
   "q": "Splitting a relation into subsets of rows (tuples) stored at different sites in a distributed database is called:",
   "options": [
    "Vertical fragmentation",
    "Horizontal fragmentation",
    "Normalization",
    "Shadow paging"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-06",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l27",
   "q": "Splitting a relation into subsets of columns (attributes) along with the primary key across sites is called:",
   "options": [
    "Horizontal fragmentation",
    "Vertical fragmentation",
    "Data mining",
    "ETL"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-07",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l27",
   "q": "Which protocol is commonly used in distributed databases to ensure atomic commit across multiple participating sites?",
   "options": [
    "Two-Phase Commit (2PC)",
    "Round-robin scheduling",
    "Bubble sort",
    "CRC-32"
   ],
   "sourceMarked": null,
   "ans": 0,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-08",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l28",
   "q": "In data warehousing, what does the acronym ETL stand for?",
   "options": [
    "Encrypt, Transfer, Load",
    "Extract, Transform, Load",
    "Evaluate, Tune, Lock",
    "Execute, Test, Log"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  },
  {
   "id": "db-prac-c6-09",
   "kind": "practice-mcq",
   "sourceCategory": "practice-mcq",
   "unit": 6,
   "lessonId": "db-l28",
   "q": "Which OLAP operation aggregates data upward along a concept hierarchy (for example, from city to country)?",
   "options": [
    "Drill-down",
    "Roll-up",
    "Normalization",
    "Selection"
   ],
   "sourceMarked": null,
   "ans": 1,
   "verified": true,
   "verificationStatus": "validated-practice",
   "verificationNote": "Original syllabus-aligned practice MCQ (NOT a PYQ and NOT from institutional PDFs).",
   "co": [
    "CO6"
   ],
   "btl": [
    "BTL1",
    "BTL2"
   ],
   "pdfModule": 6,
   "sources": [
    "Mission 9+ / CSBS-5th-sem original practice (PCC-CSBS502 syllabus-aligned)"
   ]
  }
 ],
 "units": [
  {
   "id": "db-u1",
   "title": "Database Architecture and Data Models",
   "hours": 9,
   "pdfPage": "6",
   "lessons": [
    {
     "id": "db-l01",
     "title": "1.1 Abstraction, independence, DDL and DML",
     "topics": [
      {
       "id": "db-l01-t1",
       "title": "1.1 Abstraction, independence, DDL and DML",
       "objective": "Explain DBMS vs file systems, three-schema architecture, data independence, and DDL/DML.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1): abstraction, schema, instance & 1/2/3-tier architectures (00:35:30\u201301:20:27); physical & logical data independence (01:34:20\u201301:44:20); DDL, DML, DQL, DCL & TCL (09:41:10\u201309:46:24).",
       "clips": [
        "db-l01-0",
        "db-l01-1",
        "db-l01-2"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l01-0",
       "asset": "rk1",
       "start": 2130,
       "end": 4827,
       "title": "Data abstraction (3 levels), schema, instance & 1/2/3-tier DBMS architectures"
      },
      {
       "id": "db-l01-1",
       "asset": "rk1",
       "start": 5660,
       "end": 6260,
       "title": "Physical and logical data independence"
      },
      {
       "id": "db-l01-2",
       "asset": "rk1",
       "start": 34870,
       "end": 35184,
       "title": "SQL command categories: DDL, DML, DQL, DCL & TCL"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 6
      }
     ]
    },
    {
     "id": "db-l02",
     "title": "1.2 ER modelling",
     "topics": [
      {
       "id": "db-l02-t1",
       "title": "1.2 ER modelling",
       "objective": "Design ER and EER diagrams with cardinality, participation, weak entities, generalization and aggregation.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 03:44:45\u201305:41:52): ER modelling, strong/weak entities, attributes, cardinalities, total/partial participation & EER (generalization, specialization, inheritance, aggregation).",
       "clips": [
        "db-l02-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l02-0",
       "asset": "rk1",
       "start": 13485,
       "end": 20512,
       "title": "ER modelling, entities, attributes, cardinalities, participation & EER (generalization, specialization, aggregation)"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 6
      }
     ]
    },
    {
     "id": "db-l03",
     "title": "1.3 Network, relational and object-oriented models",
     "topics": [
      {
       "id": "db-l03-t1",
       "title": "1.3 Network, relational and object-oriented models",
       "objective": "Compare hierarchical, network, relational, and object-oriented data models.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1): hierarchical, network, relational, ER, object-oriented & NoSQL data models (01:20:28\u201301:34:19); relational model fundamentals (06:06:39\u201306:12:56).",
       "clips": [
        "db-l03-0",
        "db-l03-1"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l03-0",
       "asset": "rk1",
       "start": 4828,
       "end": 5659,
       "title": "Data models: hierarchical, network, relational, ER, object-oriented & NoSQL"
      },
      {
       "id": "db-l03-1",
       "asset": "rk1",
       "start": 21999,
       "end": 22376,
       "title": "Relational model fundamentals"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 6
      }
     ]
    },
    {
     "id": "db-l04",
     "title": "1.4 Integrity and data operations",
     "topics": [
      {
       "id": "db-l04-t1",
       "title": "1.4 Integrity and data operations",
       "objective": "Apply key, domain, entity integrity and referential integrity constraints.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 02:28:48\u201303:31:44): foreign keys, referential integrity, cascading actions & all 8 integrity constraints (domain, entity, referential, key, check, null, unique, default).",
       "clips": [
        "db-l04-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l04-0",
       "asset": "rk1",
       "start": 8928,
       "end": 12704,
       "title": "Foreign keys, referential integrity, cascading actions & 8 integrity constraints"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 6
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u1",
    "key": "test-db-u1",
    "title": "Chapter 1 Mastery Assessment",
    "kind": "quiz",
    "note": "14 validated MCQs (14 institutional). 2 unverified/ambiguous institutional item(s) excluded from scoring.",
    "pass": 7,
    "questions": [
     {
      "id": "db-mcq-005",
      "q": "Which of the following is not the responsibility of DBA?",
      "options": [
       "Network maintenance",
       "Routine maintenance",
       "Schema definition",
       "Authorization for data access"
      ],
      "correct": 0,
      "a": "Network maintenance",
      "lessonId": "db-l01",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-006",
      "q": "A relation can have only one _______________ key.",
      "options": [
       "Candidate",
       "Primary",
       "Unique",
       "Foreign"
      ],
      "correct": 1,
      "a": "Primary",
      "lessonId": "db-l04",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-007",
      "q": "Which of the following shapes represent an entity in an entity set?",
      "options": [
       "Circle",
       "Rectangle",
       "Ellipse",
       "diamond"
      ],
      "correct": 1,
      "a": "Rectangle",
      "lessonId": "db-l02",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-008",
      "q": "The overall structure of a database is called _____________",
      "options": [
       "Schema",
       "Instance",
       "Data Dictionary",
       "Data Abstraction"
      ],
      "correct": 0,
      "a": "Schema",
      "lessonId": "db-l01",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-010",
      "q": "Which of the following is used to represent the relationship between tables?",
      "options": [
       "Primary key",
       "Foreign key",
       "Super key",
       "Candidate key"
      ],
      "correct": 1,
      "a": "Foreign key",
      "lessonId": "db-l04",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-011",
      "q": "Which one of the following refers to the data about data?",
      "options": [
       "Directory",
       "Sub-data",
       "Meta-data",
       "Data - warehouse"
      ],
      "correct": 2,
      "a": "Meta-data",
      "lessonId": "db-l01",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-014",
      "q": "Which of the following refers to the number of tuples in a relation?",
      "options": [
       "Entity",
       "Column",
       "Cardinality",
       "NOTA"
      ],
      "correct": 2,
      "a": "Cardinality",
      "lessonId": "db-l04",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-015",
      "q": "Tree structures are used to store data in:",
      "options": [
       "Network model",
       "Hierarchical model",
       "Relational model",
       "Object-oriented model"
      ],
      "correct": 1,
      "a": "Hierarchical model",
      "lessonId": "db-l03",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-022",
      "q": "In which of the following formats is data stored in a database?",
      "options": [
       "Tabular",
       "Diagonal",
       "Columnar",
       "NOTA"
      ],
      "correct": 0,
      "a": "Tabular",
      "lessonId": "db-l04",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-027",
      "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
      "options": [
       "Relational Schema",
       "Network Schema",
       "Hierarchical Schema",
       "All of these"
      ],
      "correct": 2,
      "a": "Hierarchical Schema",
      "lessonId": "db-l03",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-030",
      "q": "A data dictionary does not provide information about",
      "options": [
       "The size of the database",
       "Who owns it",
       "Size of the disk storage device",
       "How data is used"
      ],
      "correct": 2,
      "a": "Size of the disk storage device",
      "lessonId": "db-l01",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-037",
      "q": "One of the short-comings of the file system is",
      "options": [
       "Data availability",
       "Fixed records",
       "Sequential records",
       "Lack of security"
      ],
      "correct": 3,
      "a": "Lack of security",
      "lessonId": "db-l01",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-039",
      "q": "Which of the following is true?",
      "options": [
       "A super key is always a candidate key.",
       "Every 3NF schema is also in BCNF.",
       "Generalization is a bottom-up design approach.",
       "NOTA."
      ],
      "correct": 2,
      "a": "Generalization is a bottom-up design approach.",
      "lessonId": "db-l02",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-046",
      "q": "Domain can be defined as _______________",
      "options": [
       "Value of a field",
       "Value of a tuple",
       "Value of a table",
       "NOTA"
      ],
      "correct": 3,
      "a": "NOTA",
      "lessonId": "db-l04",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     }
    ]
   }
  },
  {
   "id": "db-u2",
   "title": "Relational Languages, Design and Optimization",
   "hours": 13,
   "pdfPage": "6-7",
   "lessons": [
    {
     "id": "db-l05",
     "title": "2.1 Relational algebra",
     "topics": [
      {
       "id": "db-l05-t1",
       "title": "2.1 Relational algebra",
       "objective": "Write relational algebra queries using selection, projection, set ops, joins and division.",
       "coverage": "core",
       "notes": "Creator-published Chapter 6 of KG1.",
       "clips": [
        "db-l05-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l05-0",
       "asset": "kg1",
       "title": "Relational algebra fundamental & derived operators",
       "start": 10148,
       "end": 11640
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l06",
     "title": "2.2 Tuple and domain calculus",
     "topics": [
      {
       "id": "db-l06-t1",
       "title": "2.2 Tuple and domain calculus",
       "objective": "Express declarative queries in tuple relational calculus (TRC) and domain relational calculus (DRC).",
       "coverage": "core",
       "notes": "Creator-published Chapter 8 of KG1.",
       "clips": [
        "db-l06-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l06-0",
       "asset": "kg1",
       "title": "Tuple and domain relational calculus",
       "start": 14874,
       "end": 15748
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l07",
     "title": "2.3 SQL3 and SQL operations",
     "topics": [
      {
       "id": "db-l07-t1",
       "title": "2.3 SQL3 and SQL operations",
       "objective": "Formulate DDL, DML, DCL, joins, subqueries, aggregation, views and triggers in SQL.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1): SQL DDL/DML basics (09:46:25\u201310:21:24); UPDATE, DELETE, ALTER, clauses, aggregates, GROUP BY/HAVING, joins, subqueries, stored procedures & views (11:05:35\u201314:27:32).",
       "clips": [
        "db-l07-0",
        "db-l07-1"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l07-0",
       "asset": "rk1",
       "start": 35185,
       "end": 37284,
       "title": "SQL DDL/DML basics: databases, CREATE TABLE, INSERT & SELECT"
      },
      {
       "id": "db-l07-1",
       "asset": "rk1",
       "start": 39935,
       "end": 52052,
       "title": "SQL operations: UPDATE, DELETE, ALTER, clauses, aggregates, GROUP BY/HAVING, joins, subqueries, procedures & views"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l08",
     "title": "2.4 MySQL, Oracle, DB2 and SQL Server",
     "topics": [
      {
       "id": "db-l08-t1",
       "title": "2.4 MySQL, Oracle, DB2 and SQL Server",
       "objective": "Compare open-source and commercial RDBMS products (MySQL, Oracle, IBM DB2, SQL Server).",
       "coverage": "core",
       "notes": "Creator-chaptered comparison covering MySQL (0:00), OracleDB (1:22), SQL Server (2:00) and IBM DB2 (3:52) via Tech Explainer (te-rdbms, 484s).",
       "clips": [
        "db-l08-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l08-0",
       "asset": "te-rdbms",
       "title": "MySQL, OracleDB, SQL Server & IBM DB2 comparison (Tech Explainer)",
       "start": 0,
       "end": 484
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l09",
     "title": "2.5 Dependencies and Armstrong axioms",
     "topics": [
      {
       "id": "db-l09-t1",
       "title": "2.5 Dependencies and Armstrong axioms",
       "objective": "Compute attribute closure, minimal cover, and apply Armstrong's axioms.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 06:57:46\u201307:58:37): functional dependencies, Armstrong's axioms, trivial/non-trivial FDs, attribute closure, candidate keys & worked problems.",
       "clips": [
        "db-l09-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l09-0",
       "asset": "rk1",
       "start": 25066,
       "end": 28717,
       "title": "Functional dependencies, Armstrong's axioms, attribute closure & candidate keys"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l10",
     "title": "2.6 Normalization",
     "topics": [
      {
       "id": "db-l10-t1",
       "title": "2.6 Normalization",
       "objective": "Normalize relations through 1NF, 2NF, 3NF, BCNF and 4NF to eliminate anomalies.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1): normalization overview, redundancy, anomalies & denormalization (06:33:32\u201306:57:45); 1NF, 2NF, 3NF, BCNF & worked problems (07:58:38\u201308:34:26); 4NF & 5NF (08:50:21\u201308:55:46).",
       "clips": [
        "db-l10-0",
        "db-l10-1",
        "db-l10-2"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l10-0",
       "asset": "rk1",
       "start": 23612,
       "end": 25065,
       "title": "Normalization overview, redundancy, anomalies & denormalization"
      },
      {
       "id": "db-l10-1",
       "asset": "rk1",
       "start": 28718,
       "end": 30866,
       "title": "1NF, 2NF, 3NF, BCNF & worked problems"
      },
      {
       "id": "db-l10-2",
       "asset": "rk1",
       "start": 31821,
       "end": 32146,
       "title": "4NF (multivalued dependencies) & 5NF (join dependencies)"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l11",
     "title": "2.7 Dependency preservation and lossless decomposition",
     "topics": [
      {
       "id": "db-l11-t1",
       "title": "2.7 Dependency preservation and lossless decomposition",
       "objective": "Test decompositions for lossless join and dependency preservation.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1): lossless-join vs lossy & dependency-preserving decomposition (08:34:27\u201308:50:20); equivalence of FD sets & minimal cover (09:12:30\u201309:28:17).",
       "clips": [
        "db-l11-0",
        "db-l11-1"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l11-0",
       "asset": "rk1",
       "start": 30867,
       "end": 31820,
       "title": "Lossless-join vs lossy & dependency-preserving decomposition"
      },
      {
       "id": "db-l11-1",
       "asset": "rk1",
       "start": 33150,
       "end": 34097,
       "title": "Equivalence of functional dependency sets & minimal cover"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l12",
     "title": "2.8 Query evaluation and equivalence",
     "topics": [
      {
       "id": "db-l12-t1",
       "title": "2.8 Query evaluation and equivalence",
       "objective": "Explain query processing stages, expression evaluation and equivalence rules.",
       "coverage": "core",
       "notes": "Creator-published Section 15 of NS2.",
       "clips": [
        "db-l12-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l12-0",
       "asset": "ns2",
       "title": "Query processing and relational algebra expression evaluation",
       "start": 9073,
       "end": 9670
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l13",
     "title": "2.9 Join methods and optimization algorithms",
     "topics": [
      {
       "id": "db-l13-t1",
       "title": "2.9 Join methods and optimization algorithms",
       "objective": "Analyze nested-loop, sort-merge and hash joins and cost-based query optimization.",
       "coverage": "core",
       "notes": "Creator-published Section 16 of NS2.",
       "clips": [
        "db-l13-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l13-0",
       "asset": "ns2",
       "title": "Join strategies and query optimization algorithms",
       "start": 9670,
       "end": 10267
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u2",
    "key": "test-db-u2",
    "title": "Chapter 2 Mastery Assessment",
    "kind": "quiz",
    "note": "19 validated MCQs (19 institutional). 6 unverified/ambiguous institutional item(s) excluded from scoring.",
    "pass": 10,
    "questions": [
     {
      "id": "db-mcq-002",
      "q": "Which of the following given statements possibly contains the error?",
      "options": [
       "select * from EMP where empid = 1003;",
       "select empid from EMP where empid = 1003;",
       "select empid from EMP;",
       "select empid where empid = 1009 and Lastname = \u2018Geller\u2019;"
      ],
      "correct": 3,
      "a": "select empid where empid = 1009 and Lastname = \u2018Geller\u2019;",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-004",
      "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
      "options": [
       "SELECT * FROM EMPINFO ORDER BY age;",
       "SELECT * FROM EMPINFO ORDER age;",
       "SELECT * FROM EMPINFO ORDER BY COLUMN age;",
       "SELECT * FROM EMPINFO SORT BY age;"
      ],
      "correct": 0,
      "a": "SELECT * FROM EMPINFO ORDER BY age;",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-009",
      "q": "Which of the following is the full form of DDL?",
      "options": [
       "Data Definition Language",
       "Data Derivation Language",
       "Detailed Data Language",
       "Dynamic Data Language"
      ],
      "correct": 0,
      "a": "Data Definition Language",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-012",
      "q": "A relation is in 1NF if all of its attributes are ___________.",
      "options": [
       "Multi-valued",
       "Atomic",
       "Non-atomic",
       "Null"
      ],
      "correct": 1,
      "a": "Atomic",
      "lessonId": "db-l10",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-013",
      "q": "The functional dependencies A->B and DB->C implies ____",
      "options": [
       "DB->A",
       "A->C",
       "DA->C",
       "B->A"
      ],
      "correct": 2,
      "a": "DA->C",
      "lessonId": "db-l09",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-017",
      "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
      "options": [
       "1NF",
       "2NF",
       "3NF",
       "BCNF"
      ],
      "correct": 1,
      "a": "2NF",
      "lessonId": "db-l10",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-018",
      "q": "Relational Algebra is a:",
      "options": [
       "Query language",
       "Procedural language",
       "Non-procedural language",
       "NOTA"
      ],
      "correct": 1,
      "a": "Procedural language",
      "lessonId": "db-l05",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-019",
      "q": "Relational Calculus is a:",
      "options": [
       "Query language",
       "Procedural language",
       "Non-procedural language",
       "NOTA"
      ],
      "correct": 2,
      "a": "Non-procedural language",
      "lessonId": "db-l06",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-020",
      "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
      "options": [
       "Select",
       "Project",
       "Union",
       "Intersection"
      ],
      "correct": 1,
      "a": "Project",
      "lessonId": "db-l05",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-021",
      "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
      "options": [
       "3NF",
       "4NF",
       "2NF",
       "BCNF"
      ],
      "correct": 1,
      "a": "4NF",
      "lessonId": "db-l10",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-026",
      "q": "Which one of the following is a fundamental operation in RA?",
      "options": [
       "Natural Join",
       "Division",
       "Set Intersection",
       "Cross Product"
      ],
      "correct": 3,
      "a": "Cross Product",
      "lessonId": "db-l05",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-028",
      "q": "Which of the following is the full form of TCL?",
      "options": [
       "Ternary Control Language",
       "Transmission Control Language",
       "Transaction Control Language",
       "Transaction Central Language"
      ],
      "correct": 2,
      "a": "Transaction Control Language",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-033",
      "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
      "options": [
       "Lossless-Join Decomposition",
       "Dependency Preserving",
       "Both (i) and (ii)",
       "None of these"
      ],
      "correct": 2,
      "a": "Both (i) and (ii)",
      "lessonId": "db-l11",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-034",
      "q": "Which of the following NOT a DDL statement?",
      "options": [
       "ALTER",
       "DROP",
       "CREATE",
       "SELECT"
      ],
      "correct": 3,
      "a": "SELECT",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-035",
      "q": "Which of the following is correct?",
      "options": [
       "An SQL query automatically eliminates duplicates.",
       "An SQL query will not work if there are no indices on the relations.",
       "SQL permits attribute names to be repeated in the same relation.",
       "NOTA"
      ],
      "correct": 3,
      "a": "NOTA",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-036",
      "q": "In order to permanently remove all the data from the STUDENT table without changing its structure, you need to execute which of the following queries?",
      "options": [
       "DROP TABLE STUDENT;",
       "DELETE ALL FROM STUDENT;",
       "DROP ALL FROM STUDENT;",
       "DELETE FROM STUDENT;"
      ],
      "correct": 3,
      "a": "DELETE FROM STUDENT;",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-044",
      "q": "NULL stands for ___________",
      "options": [
       "Zero",
       "Garbage",
       "Space",
       "Absence of any value"
      ],
      "correct": 3,
      "a": "Absence of any value",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-045",
      "q": "A table joined with itself is called _________________",
      "options": [
       "Join",
       "Outer-join",
       "Self-join",
       "Equi-join"
      ],
      "correct": 2,
      "a": "Self-join",
      "lessonId": "db-l07",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-049",
      "q": "In R (A, B, C, D), if we get (AB)+ = {A, B, C, D), then AB is the _______________ key of R.",
      "options": [
       "Primary key",
       "Super key",
       "Candidate key",
       "Foreign key"
      ],
      "correct": 1,
      "a": "Super key",
      "lessonId": "db-l09",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     }
    ]
   }
  },
  {
   "id": "db-u3",
   "title": "Storage and Indexing",
   "hours": 3,
   "pdfPage": "7",
   "lessons": [
    {
     "id": "db-l14",
     "title": "3.1 Indices",
     "topics": [
      {
       "id": "db-l14-t1",
       "title": "3.1 Indices",
       "objective": "Differentiate primary, clustered, secondary, dense, sparse and multilevel indices.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 18:13:17\u201318:57:24): physical storage, file organization, sparse/dense/primary/clustering/multi-level/secondary indexing & SQL indexes.",
       "clips": [
        "db-l14-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l14-0",
       "asset": "rk1",
       "start": 65597,
       "end": 68244,
       "title": "Physical storage, file organization, sparse/dense/primary/clustering/multi-level/secondary indexing"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l15",
     "title": "3.2 B-trees",
     "topics": [
      {
       "id": "db-l15-t1",
       "title": "3.2 B-trees",
       "objective": "Construct and search B-trees and B+ trees and solve order/node numericals.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 18:57:25\u201319:33:58): B-trees (order, insertion, deletion, numericals) & B+ trees.",
       "clips": [
        "db-l15-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l15-0",
       "asset": "rk1",
       "start": 68245,
       "end": 70438,
       "title": "B-trees (order, insertion, deletion, numericals) & B+ trees"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l16",
     "title": "3.3 Hashing",
     "topics": [
      {
       "id": "db-l16-t1",
       "title": "3.3 Hashing",
       "objective": "Explain hash functions, collisions, static hashing and extendible/dynamic hashing.",
       "coverage": "core",
       "notes": "Full verified lecture (2248s) by IIT Madras BS Degree Programme.",
       "clips": [
        "db-l16-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l16-0",
       "asset": "iitm-hash",
       "title": "Static hashing, dynamic hashing & collision handling",
       "start": 0,
       "end": 2248
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u3",
    "key": "test-db-u3",
    "title": "Chapter 3 Mastery Assessment",
    "kind": "quiz",
    "note": "9 validated MCQs (9 institutional). 1 unverified/ambiguous institutional item(s) excluded from scoring.",
    "pass": 5,
    "questions": [
     {
      "id": "db-mcq-070",
      "q": "A file normally contains records pertaining to a single",
      "options": [
       "DB",
       "Tuple",
       "Table",
       "Index"
      ],
      "correct": 2,
      "a": "Table",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-071",
      "q": "Block size on disk and buffer size in main memory are",
      "options": [
       "Same and fixed",
       "Same and can vary",
       "Different and fixed",
       "Different and varying"
      ],
      "correct": 0,
      "a": "Same and fixed",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-072",
      "q": "Input and output between disk and RAM is in terms of",
      "options": [
       "Table",
       "Entire DB",
       "Block that contain contains the data",
       "Files containing data"
      ],
      "correct": 2,
      "a": "Block that contain contains the data",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-073",
      "q": "Defining data structures to store records into a file is the job of a",
      "options": [
       "File manager",
       "Buffer manager",
       "Disk manager",
       "Block manager"
      ],
      "correct": 0,
      "a": "File manager",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-074",
      "q": "Hashing technique is alternative to",
      "options": [
       "Normalization",
       "Buffering",
       "Indexing",
       "Querying"
      ],
      "correct": 2,
      "a": "Indexing",
      "lessonId": "db-l16",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-075",
      "q": "The following hashing scheme needs a directory structure",
      "options": [
       "Linear",
       "Extendible",
       "Internal",
       "Direct Hashing"
      ],
      "correct": 1,
      "a": "Extendible",
      "lessonId": "db-l16",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-076",
      "q": "When two records are hashed to the same address it is known as",
      "options": [
       "Match",
       "Collision",
       "Clash",
       "Coincidence"
      ],
      "correct": 1,
      "a": "Collision",
      "lessonId": "db-l16",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-077",
      "q": "A clustering index is defined on the fields which are of the type",
      "options": [
       "Non-key and ordering",
       "Non-key and non-ordering",
       "Key and ordering",
       "Key and non-ordering"
      ],
      "correct": 0,
      "a": "Non-key and ordering",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-079",
      "q": "An index is clustered if",
      "options": [
       "It is on a set of fields that form a candidate key",
       "It is on a set of fields that include a primary key",
       "The data records of the file are organized in the same order as the data entries of the index",
       "The data records of the file are not organized in the same order as the data entries of the index"
      ],
      "correct": 2,
      "a": "The data records of the file are organized in the same order as the data entries of the index",
      "lessonId": "db-l14",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     }
    ]
   }
  },
  {
   "id": "db-u4",
   "title": "Transaction Processing",
   "hours": 5,
   "pdfPage": "7",
   "lessons": [
    {
     "id": "db-l17",
     "title": "4.1 ACID and schedules",
     "topics": [
      {
       "id": "db-l17-t1",
       "title": "4.1 ACID and schedules",
       "objective": "Explain ACID properties, transaction states, dirty read, lost update and unrepeatable read.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 15:46:42\u201316:52:22): transactions, states, ACID properties, isolation levels, concurrency anomalies & schedule types.",
       "clips": [
        "db-l17-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l17-0",
       "asset": "rk1",
       "start": 56802,
       "end": 60742,
       "title": "Transactions, states, ACID properties, isolation levels, anomalies & schedule types"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l18",
     "title": "4.2 Serializability",
     "topics": [
      {
       "id": "db-l18-t1",
       "title": "4.2 Serializability",
       "objective": "Test schedules for conflict serializability, view serializability, recoverability and strictness.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 16:52:23\u201317:25:57): conflict & view serializability with worked problems.",
       "clips": [
        "db-l18-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l18-0",
       "asset": "rk1",
       "start": 60743,
       "end": 62757,
       "title": "Conflict & view serializability with worked problems"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l19",
     "title": "4.3 Locking and timestamp scheduling",
     "topics": [
      {
       "id": "db-l19-t1",
       "title": "4.3 Locking and timestamp scheduling",
       "objective": "Apply shared/exclusive locks, two-phase locking variants and timestamp ordering.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 17:25:58\u201318:04:33): concurrency control, lock-based protocols, 2PL variants, deadlocks & timestamp ordering.",
       "clips": [
        "db-l19-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l19-0",
       "asset": "rk1",
       "start": 62758,
       "end": 65073,
       "title": "Concurrency control, lock-based protocols, 2PL variants, deadlocks & timestamp ordering"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l20",
     "title": "4.4 Multiversion and optimistic concurrency",
     "topics": [
      {
       "id": "db-l20-t1",
       "title": "4.4 Multiversion and optimistic concurrency",
       "objective": "Explain multiversion concurrency control (MVCC) and validation-based/optimistic schemes.",
       "coverage": "core",
       "notes": "MVCC covered by Prof. Dr. Jens Dittrich (2306s); optimistic/validation-based concurrency covered in KG1 Ch. 10 (05:01:02\u201305:33:30).",
       "clips": [
        "db-l20-0",
        "db-l20-1"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l20-0",
       "asset": "jens-mvcc",
       "title": "Multi-Version Concurrency Control (MVCC)",
       "start": 0,
       "end": 2306
      },
      {
       "id": "db-l20-1",
       "asset": "kg1",
       "title": "Validation-based (optimistic) protocol, Thomas Write Rule & multiple granularity (KG1 Ch. 10)",
       "start": 18062,
       "end": 20010
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l21",
     "title": "4.5 Recovery",
     "topics": [
      {
       "id": "db-l21-t1",
       "title": "4.5 Recovery",
       "objective": "Explain failure classification, log-based recovery (deferred/immediate update), checkpoints and undo/redo.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 18:04:34\u201318:08:22): database failures, recovery phases (analysis, redo, undo), backups, WAL & shadow paging.",
       "clips": [
        "db-l21-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l21-0",
       "asset": "rk1",
       "start": 65074,
       "end": 65302,
       "title": "Database recovery: failures, analysis/redo/undo, backups, WAL & shadow paging"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u4",
    "key": "test-db-u4",
    "title": "Chapter 4 Mastery Assessment",
    "kind": "quiz",
    "note": "25 validated MCQs (25 institutional). 1 unverified/ambiguous institutional item(s) excluded from scoring.",
    "pass": 13,
    "questions": [
     {
      "id": "db-mcq-001",
      "q": "Isolation means ______________",
      "options": [
       "Transaction must not interfere with each other",
       "Transaction must interfere with each other",
       "Transaction must be in a consistent state",
       "Transaction must be executed immediately"
      ],
      "correct": 0,
      "a": "Transaction must not interfere with each other",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-023",
      "q": "Which of the following is the way to undo the effects of an aborted transaction?",
      "options": [
       "Compensation transaction",
       "Roll back",
       "Recovery",
       "Error control"
      ],
      "correct": 1,
      "a": "Roll back",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-024",
      "q": "Commit command can ensure _____________",
      "options": [
       "Atomicity",
       "Consistency",
       "Durability",
       "Isolation"
      ],
      "correct": 2,
      "a": "Durability",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-025",
      "q": "Serializability of concurrent transactions is ensured by ____________",
      "options": [
       "Locking",
       "Time-stamping",
       "Both (i) and (ii)",
       "NOTA"
      ],
      "correct": 2,
      "a": "Both (i) and (ii)",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-043",
      "q": "The concurrency control has the problem of ____________",
      "options": [
       "Lost Update",
       "Dirty Read",
       "Unrepeatable Read",
       "All of these"
      ],
      "correct": 3,
      "a": "All of these",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-050",
      "q": "Concurrent processing of transaction will destroy",
      "options": [
       "Consistency",
       "Dependency",
       "Redundancy",
       "Integrity"
      ],
      "correct": 0,
      "a": "Consistency",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-051",
      "q": "The disadvantage of a serial is that",
      "options": [
       "It is time consuming",
       "Does not exploit concurrency",
       "Is consistent",
       "None of these"
      ],
      "correct": 1,
      "a": "Does not exploit concurrency",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-052",
      "q": "The instructions of a transaction are executed in _______ manner in a concurrent schedule.",
      "options": [
       "Interleaved",
       "Serial",
       "Overlapped",
       "All of these"
      ],
      "correct": 0,
      "a": "Interleaved",
      "lessonId": "db-l18",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-053",
      "q": "Conflict serializability can be tested using a",
      "options": [
       "Bar graph",
       "Pie Chart",
       "Precedence Graph",
       "State Chart Diagram"
      ],
      "correct": 2,
      "a": "Precedence Graph",
      "lessonId": "db-l18",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-054",
      "q": "Serializability can be implemented using",
      "options": [
       "Locks",
       "Indices",
       "Views",
       "Schedules"
      ],
      "correct": 0,
      "a": "Locks",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-055",
      "q": "If a transaction acquires a lock on a data item in X-mode, other transaction can perform",
      "options": [
       "Read",
       "Write",
       "Modify",
       "None"
      ],
      "correct": 3,
      "a": "None",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-056",
      "q": "What is the first phase of 2PL?",
      "options": [
       "Lock",
       "Unlock",
       "Upgrade",
       "Downgrade"
      ],
      "correct": 0,
      "a": "Lock",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-057",
      "q": "In graph based locking protocols, what data structure is used?",
      "options": [
       "Arbitrary graph",
       "Tree",
       "Arrays",
       "Stacks"
      ],
      "correct": 1,
      "a": "Tree",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-058",
      "q": "Each data item will have how many time-stamps?",
      "options": [
       "2",
       "3",
       "4",
       "0"
      ],
      "correct": 0,
      "a": "2",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-059",
      "q": "A transaction is a",
      "options": [
       "set of programs",
       "set of instructions that can access and modify data",
       "set of data locks",
       "set of SQL operations"
      ],
      "correct": 1,
      "a": "set of instructions that can access and modify data",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-060",
      "q": "Stable storage means",
      "options": [
       "Strong data on disk",
       "Strong data on tape",
       "Stored data in a book",
       "Stored on more than one storage media"
      ],
      "correct": 3,
      "a": "Stored on more than one storage media",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-061",
      "q": "When will a transaction ensure DB consistency?",
      "options": [
       "Before and after execution of a transaction",
       "During the execution of a transaction",
       "Both (a) and (b)",
       "None of these"
      ],
      "correct": 0,
      "a": "Before and after execution of a transaction",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-062",
      "q": "A transaction which is completely and successfully executed is known as _______________",
      "options": [
       "Committed",
       "Roll Back",
       "Aborted",
       "Started"
      ],
      "correct": 0,
      "a": "Committed",
      "lessonId": "db-l17",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-063",
      "q": "The \u2018undo\u2019 and \u2018redo\u2019 operations are adopted in:",
      "options": [
       "Log-based Recovery",
       "Shadow Paging",
       "Locking",
       "Transaction Execution"
      ],
      "correct": 0,
      "a": "Log-based Recovery",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-064",
      "q": "In immediate update modification protocol,",
      "options": [
       "Only undo is necessary",
       "Redo is sufficient",
       "Both are needed",
       "None of these"
      ],
      "correct": 2,
      "a": "Both are needed",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-065",
      "q": "Old value of the data item is necessary in case of",
      "options": [
       "Deferred Update",
       "Immediate Update",
       "Shadow Paging",
       "Log-based recovery"
      ],
      "correct": 1,
      "a": "Immediate Update",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-066",
      "q": "Shadow paging technique",
      "options": [
       "Needs to maintain a log",
       "No log is required",
       "It is optional to have a log",
       "None of these"
      ],
      "correct": 1,
      "a": "No log is required",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-067",
      "q": "Shadow paging needs ______________ no. of page tables.",
      "options": [
       "2",
       "3",
       "4",
       "1"
      ],
      "correct": 0,
      "a": "2",
      "lessonId": "db-l21",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-068",
      "q": "Which of the following concurrency control protocols ensure both conflict serializability and freedom from deadlocks? I. 2PL II. Time-Stamp based Locking Protocol",
      "options": [
       "Only I",
       "Only II",
       "Both I and II",
       "Neither I or II"
      ],
      "correct": 1,
      "a": "Only II",
      "lessonId": "db-l19",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-069",
      "q": "Which of the following scenarios may lead to an irrecoverable error in a DBMS?",
      "options": [
       "A transaction writes a data item after it is read by an uncommitted transaction",
       "A transaction reads a data item after it is read by an uncommitted transaction",
       "A transaction reads a data item after it is written by an committed transaction",
       "A transaction reads a data item after it is written by an uncommitted transaction"
      ],
      "correct": 3,
      "a": "A transaction reads a data item after it is written by an uncommitted transaction",
      "lessonId": "db-l18",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     }
    ]
   }
  },
  {
   "id": "db-u5",
   "title": "Database Security",
   "hours": 3,
   "pdfPage": "7",
   "lessons": [
    {
     "id": "db-l22",
     "title": "5.1 Authentication and authorization",
     "topics": [
      {
       "id": "db-l22-t1",
       "title": "5.1 Authentication and authorization",
       "objective": "Differentiate database authentication and authorization mechanisms.",
       "coverage": "core",
       "notes": "Full verified video (533s) by Learn Coding.",
       "clips": [
        "db-l22-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l22-0",
       "asset": "lc-auth",
       "title": "DBMS authentication and authorization",
       "start": 0,
       "end": 533
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l23",
     "title": "5.2 DAC, MAC and RBAC",
     "topics": [
      {
       "id": "db-l23-t1",
       "title": "5.2 DAC, MAC and RBAC",
       "objective": "Compare Discretionary (DAC), Mandatory (MAC) and Role-Based Access Control (RBAC).",
       "coverage": "core",
       "notes": "Creator-published Topic 3 (20:46\u201333:19) of ltb-sec.",
       "clips": [
        "db-l23-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l23-0",
       "asset": "ltb-sec",
       "title": "DAC, MAC and RBAC access control models",
       "start": 1246,
       "end": 1999
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l24",
     "title": "5.3 Intrusion detection and SQL injection",
     "topics": [
      {
       "id": "db-l24-t1",
       "title": "5.3 Intrusion detection and SQL injection",
       "objective": "Identify SQL injection attacks, prevention techniques and database intrusion detection.",
       "coverage": "core",
       "notes": "Creator-published Topics 4\u20135 (33:20\u201355:40) of ltb-sec.",
       "clips": [
        "db-l24-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l24-0",
       "asset": "ltb-sec",
       "title": "SQL injection attacks, prevention & intrusion detection systems",
       "start": 2000,
       "end": 3340
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u5",
    "key": "test-db-u5",
    "title": "Chapter 5 Mastery Assessment",
    "kind": "quiz",
    "note": "10 validated MCQs (3 institutional + 7 original practice). 1 unverified/ambiguous institutional item(s) excluded from scoring.",
    "pass": 5,
    "questions": [
     {
      "id": "db-mcq-048",
      "q": "\u2018Grant\u2019 command is an example of ________________",
      "options": [
       "DDL",
       "DCL",
       "DML",
       "DQL"
      ],
      "correct": 1,
      "a": "DCL",
      "lessonId": "db-l22",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-080",
      "q": "How can we prevent SQL injection attacks?",
      "options": [
       "We should predefine the input type, input field and length of the user data to validate the input for user authentication",
       "Access privileges should be restricted for the users",
       "Administrator accounts should not be used",
       "All of these"
      ],
      "correct": 3,
      "a": "All of these",
      "lessonId": "db-l24",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-mcq-082",
      "q": "Which of the following is true about the type of SQL Injection attack?",
      "options": [
       "Install malicious program",
       "Export valuable data",
       "Get user login detail",
       "All of the above"
      ],
      "correct": 3,
      "a": "All of the above",
      "lessonId": "db-l24",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-01",
      "q": "Which security mechanism verifies the claimed identity of a database user before granting a session?",
      "options": [
       "Authorization",
       "Authentication",
       "Encryption",
       "Normalization"
      ],
      "correct": 1,
      "a": "Authentication",
      "lessonId": "db-l22",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-02",
      "q": "In SQL, which command removes a previously granted privilege from a user or role?",
      "options": [
       "DELETE",
       "DROP",
       "REVOKE",
       "ROLLBACK"
      ],
      "correct": 2,
      "a": "REVOKE",
      "lessonId": "db-l22",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-03",
      "q": "In Discretionary Access Control (DAC), who primarily decides which users receive access rights to a database object?",
      "options": [
       "The security clearance engine only",
       "The owner of the object",
       "An external firewall",
       "The operating system kernel only"
      ],
      "correct": 1,
      "a": "The owner of the object",
      "lessonId": "db-l23",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-04",
      "q": "Which access control model assigns security labels (such as Top Secret or Confidential) to both subjects and objects and enforces central policy rules?",
      "options": [
       "DAC",
       "MAC",
       "RBAC",
       "ACID"
      ],
      "correct": 1,
      "a": "MAC",
      "lessonId": "db-l23",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-05",
      "q": "In Role-Based Access Control (RBAC), permissions are directly assigned to:",
      "options": [
       "Individual tables only",
       "Roles rather than individual users",
       "Physical disk blocks",
       "Network subnets"
      ],
      "correct": 1,
      "a": "Roles rather than individual users",
      "lessonId": "db-l23",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-06",
      "q": "Which coding practice is the most effective primary defense against SQL injection attacks?",
      "options": [
       "Storing passwords in plaintext",
       "Parameterized queries (prepared statements)",
       "Concatenating raw user input into SQL strings",
       "Disabling database authentication"
      ],
      "correct": 1,
      "a": "Parameterized queries (prepared statements)",
      "lessonId": "db-l24",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c5-07",
      "q": "What is the main purpose of a database Intrusion Detection System (IDS)?",
      "options": [
       "Compress transaction logs",
       "Detect anomalous or unauthorized access patterns and potential attacks",
       "Normalize relational schemas",
       "Compute attribute closures"
      ],
      "correct": 1,
      "a": "Detect anomalous or unauthorized access patterns and potential attacks",
      "lessonId": "db-l24",
      "sourceCategory": "practice-mcq",
      "marks": 1
     }
    ]
   }
  },
  {
   "id": "db-u6",
   "title": "Advanced Databases",
   "hours": 3,
   "pdfPage": "7",
   "lessons": [
    {
     "id": "db-l25",
     "title": "6.1 Object-oriented and object-relational databases",
     "topics": [
      {
       "id": "db-l25-t1",
       "title": "6.1 Object-oriented and object-relational databases",
       "objective": "Explain OODBMS and ORDBMS concepts, complex objects and inheritance.",
       "coverage": "core",
       "notes": "Full verified video (564s) by Simple Digital School.",
       "clips": [
        "db-l25-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l25-0",
       "asset": "oodb-vid",
       "title": "Object-oriented and object-relational database models (OODB & ORDBMS)",
       "start": 0,
       "end": 564
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l26",
     "title": "6.2 Logical and web databases",
     "topics": [
      {
       "id": "db-l26-t1",
       "title": "6.2 Logical and web databases",
       "objective": "Describe web databases and logical/deductive database fundamentals.",
       "coverage": "partial",
       "notes": "Web DB covered in embedded lecture (792s); Datalog/deductive DB reference linked (YouTube duration/embed pending manual verification due to bot gate).",
       "clips": [
        "db-l26-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l26-0",
       "asset": "webdb-vid",
       "title": "Web databases and distributed database overview",
       "start": 0,
       "end": 792
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      },
      {
       "to": "datalog-ref"
      }
     ]
    },
    {
     "id": "db-l27",
     "title": "6.3 Distributed databases",
     "topics": [
      {
       "id": "db-l27-t1",
       "title": "6.3 Distributed databases",
       "objective": "Analyze distributed DB architectures, fragmentation, replication, transparency and transactions.",
       "coverage": "core",
       "notes": "Transcript-verified in Riti Kumari (rk1, 19:33:59\u201319:53:54): distributed databases & scaling \u2014 load balancing, replication, sharding/fragmentation, caching & partitioning.",
       "clips": [
        "db-l27-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l27-0",
       "asset": "rk1",
       "start": 70439,
       "end": 71634,
       "title": "Distributed databases & scaling: replication, sharding/fragmentation, partitioning & caching"
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      }
     ]
    },
    {
     "id": "db-l28",
     "title": "6.4 Warehousing and mining",
     "topics": [
      {
       "id": "db-l28-t1",
       "title": "6.4 Warehousing and mining",
       "objective": "Explain data warehousing, ETL pipelines, OLAP and data mining overview.",
       "coverage": "partial",
       "notes": "Data warehousing, ETL, OLAP vs OLTP & OLAP ops fully covered (1176s total across 3 Gate Smashers clips); Data Mining intro linked (duration/embed pending manual verification).",
       "clips": [
        "db-l28-0",
        "db-l28-1",
        "db-l28-2"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l28-0",
       "asset": "gs-dw",
       "title": "Data warehousing and ETL fundamentals (Gate Smashers)",
       "start": 20,
       "end": 238
      },
      {
       "id": "db-l28-1",
       "asset": "gs-olap-vs",
       "title": "OLAP vs OLTP with real-life examples (Gate Smashers)",
       "start": 0,
       "end": 459
      },
      {
       "id": "db-l28-2",
       "asset": "gs-olap-ops",
       "title": "OLAP operations: Slice, Dice, Roll-Up, Drill-Down, Pivot (Gate Smashers)",
       "start": 0,
       "end": 499
      }
     ],
     "resources": [
      {
       "to": "syllabus",
       "page": 7
      },
      {
       "to": "datamining-ref"
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u6",
    "key": "test-db-u6",
    "title": "Chapter 6 Mastery Assessment",
    "kind": "quiz",
    "note": "10 validated MCQs (1 institutional + 9 original practice).",
    "pass": 5,
    "questions": [
     {
      "id": "db-mcq-003",
      "q": "Object-oriented database is an alternative implementation of _______________ model.",
      "options": [
       "Logical",
       "Cross",
       "Relational",
       "linera"
      ],
      "correct": 2,
      "a": "Relational",
      "lessonId": "db-l25",
      "sourceCategory": "institutional-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-01",
      "q": "In an Object-Oriented Database (OODB), every object is uniquely identified across its lifetime by an immutable:",
      "options": [
       "Foreign key only",
       "Object Identifier (OID)",
       "Hash bucket",
       "Check digit"
      ],
      "correct": 1,
      "a": "Object Identifier (OID)",
      "lessonId": "db-l25",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-02",
      "q": "An Object-Relational DBMS (ORDBMS) primarily extends a relational database with:",
      "options": [
       "No query language",
       "Object-oriented features such as complex types, inheritance and user-defined methods",
       "Only flat text files",
       "Removal of ACID transactions"
      ],
      "correct": 1,
      "a": "Object-oriented features such as complex types, inheritance and user-defined methods",
      "lessonId": "db-l25",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-03",
      "q": "Which declarative query language is specifically associated with deductive (logical) databases using facts and rules?",
      "options": [
       "HTML",
       "Datalog",
       "CSS",
       "JSON Schema"
      ],
      "correct": 1,
      "a": "Datalog",
      "lessonId": "db-l26",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-04",
      "q": "In a typical three-tier web database architecture, which layer mediates HTTP requests and executes business logic between the browser and DBMS?",
      "options": [
       "Physical disk layer",
       "Application / Web server tier",
       "B-tree index leaf layer",
       "RAID controller"
      ],
      "correct": 1,
      "a": "Application / Web server tier",
      "lessonId": "db-l26",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-05",
      "q": "Splitting a relation into subsets of rows (tuples) stored at different sites in a distributed database is called:",
      "options": [
       "Vertical fragmentation",
       "Horizontal fragmentation",
       "Normalization",
       "Shadow paging"
      ],
      "correct": 1,
      "a": "Horizontal fragmentation",
      "lessonId": "db-l27",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-06",
      "q": "Splitting a relation into subsets of columns (attributes) along with the primary key across sites is called:",
      "options": [
       "Horizontal fragmentation",
       "Vertical fragmentation",
       "Data mining",
       "ETL"
      ],
      "correct": 1,
      "a": "Vertical fragmentation",
      "lessonId": "db-l27",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-07",
      "q": "Which protocol is commonly used in distributed databases to ensure atomic commit across multiple participating sites?",
      "options": [
       "Two-Phase Commit (2PC)",
       "Round-robin scheduling",
       "Bubble sort",
       "CRC-32"
      ],
      "correct": 0,
      "a": "Two-Phase Commit (2PC)",
      "lessonId": "db-l27",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-08",
      "q": "In data warehousing, what does the acronym ETL stand for?",
      "options": [
       "Encrypt, Transfer, Load",
       "Extract, Transform, Load",
       "Evaluate, Tune, Lock",
       "Execute, Test, Log"
      ],
      "correct": 1,
      "a": "Extract, Transform, Load",
      "lessonId": "db-l28",
      "sourceCategory": "practice-mcq",
      "marks": 1
     },
     {
      "id": "db-prac-c6-09",
      "q": "Which OLAP operation aggregates data upward along a concept hierarchy (for example, from city to country)?",
      "options": [
       "Drill-down",
       "Roll-up",
       "Normalization",
       "Selection"
      ],
      "correct": 1,
      "a": "Roll-up",
      "lessonId": "db-l28",
      "sourceCategory": "practice-mcq",
      "marks": 1
     }
    ]
   }
  }
 ],
 "mocks": [
  {
   "id": "db-mock-1",
   "title": "DBMS Mock Paper 1 (Provisional \u00b7 70 Marks)",
   "minutes": 180,
   "provisional": true,
   "pass": 28,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Validated Institutional MCQs)",
     "choose": 10,
     "marks": 1,
     "objective": true,
     "questions": [
      {
       "id": "db-m1-a1",
       "q": "Isolation means ______________",
       "options": [
        "Transaction must not interfere with each other",
        "Transaction must interfere with each other",
        "Transaction must be in a consistent state",
        "Transaction must be executed immediately"
       ],
       "correct": 0,
       "a": "Transaction must not interfere with each other"
      },
      {
       "id": "db-m1-a2",
       "q": "Which of the following given statements possibly contains the error?",
       "options": [
        "select * from EMP where empid = 1003;",
        "select empid from EMP where empid = 1003;",
        "select empid from EMP;",
        "select empid where empid = 1009 and Lastname = \u2018Geller\u2019;"
       ],
       "correct": 3,
       "a": "select empid where empid = 1009 and Lastname = \u2018Geller\u2019;"
      },
      {
       "id": "db-m1-a3",
       "q": "Object-oriented database is an alternative implementation of _______________ model.",
       "options": [
        "Logical",
        "Cross",
        "Relational",
        "linera"
       ],
       "correct": 2,
       "a": "Relational"
      },
      {
       "id": "db-m1-a4",
       "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
       "options": [
        "SELECT * FROM EMPINFO ORDER BY age;",
        "SELECT * FROM EMPINFO ORDER age;",
        "SELECT * FROM EMPINFO ORDER BY COLUMN age;",
        "SELECT * FROM EMPINFO SORT BY age;"
       ],
       "correct": 0,
       "a": "SELECT * FROM EMPINFO ORDER BY age;"
      },
      {
       "id": "db-m1-a5",
       "q": "Which of the following is not the responsibility of DBA?",
       "options": [
        "Network maintenance",
        "Routine maintenance",
        "Schema definition",
        "Authorization for data access"
       ],
       "correct": 0,
       "a": "Network maintenance"
      },
      {
       "id": "db-m1-a6",
       "q": "A relation can have only one _______________ key.",
       "options": [
        "Candidate",
        "Primary",
        "Unique",
        "Foreign"
       ],
       "correct": 1,
       "a": "Primary"
      },
      {
       "id": "db-m1-a7",
       "q": "Which of the following shapes represent an entity in an entity set?",
       "options": [
        "Circle",
        "Rectangle",
        "Ellipse",
        "diamond"
       ],
       "correct": 1,
       "a": "Rectangle"
      },
      {
       "id": "db-m1-a8",
       "q": "The overall structure of a database is called _____________",
       "options": [
        "Schema",
        "Instance",
        "Data Dictionary",
        "Data Abstraction"
       ],
       "correct": 0,
       "a": "Schema"
      },
      {
       "id": "db-m1-a9",
       "q": "Which of the following is the full form of DDL?",
       "options": [
        "Data Definition Language",
        "Data Derivation Language",
        "Detailed Data Language",
        "Dynamic Data Language"
       ],
       "correct": 0,
       "a": "Data Definition Language"
      },
      {
       "id": "db-m1-a10",
       "q": "Which of the following is used to represent the relationship between tables?",
       "options": [
        "Primary key",
        "Foreign key",
        "Super key",
        "Candidate key"
       ],
       "correct": 1,
       "a": "Foreign key"
      }
     ]
    },
    {
     "title": "Group B \u00b7 Short Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 5,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m1-b1",
       "q": "Compare a DBMS with a traditional file-processing system. Discuss the benefits and limitations of database management. [2012\u201313; 2013; 2014; 2016 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-001]",
       "questionOnly": true
      },
      {
       "id": "db-m1-b2",
       "q": "Explain the three-schema architecture (external, conceptual and internal levels) with a diagram. [2012\u201313; 2013; 2015; 2016; 2017\u201318; 2025 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-002]",
       "questionOnly": true
      },
      {
       "id": "db-m1-b3",
       "q": "Differentiate logical and physical data independence, and explain how the three-schema architecture supports them. [2012\u201313; 2013; 2015; 2016; 2017\u201318 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-003]",
       "questionOnly": true
      },
      {
       "id": "db-m1-b4",
       "q": "Distinguish a database schema from a database instance. [2017\u201318; 2025; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-004]",
       "questionOnly": true
      },
      {
       "id": "db-m1-b5",
       "q": "Describe the responsibilities and functions of a Database Administrator (DBA). [2012\u201313; 2017\u201318; 2023; 2024; 2025; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-005]",
       "questionOnly": true
      }
     ]
    },
    {
     "title": "Group C \u00b7 Long Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 15,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m1-c1",
       "q": "Compare a DBMS with a traditional file-processing system. Discuss the benefits and limitations of database management. [2012\u201313; 2013; 2014; 2016 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-001]",
       "questionOnly": true
      },
      {
       "id": "db-m1-c2",
       "q": "Differentiate logical and physical data independence, and explain how the three-schema architecture supports them. [2012\u201313; 2013; 2015; 2016; 2017\u201318 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-003]",
       "questionOnly": true
      },
      {
       "id": "db-m1-c3",
       "q": "Describe the major database models, including hierarchical, network, relational and object-oriented models. [2011\u201312; 2012\u201313; 2016; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-007]",
       "questionOnly": true
      },
      {
       "id": "db-m1-c4",
       "q": "Draw an ER diagram for a given real-world application, such as a hospital, registrar's office or supplier system. [2013; 2014; 2016; 2017\u201318; 2024 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-009]",
       "questionOnly": true
      },
      {
       "id": "db-m1-c5",
       "q": "Write relational algebra expressions for queries on given relations (e.g., Sailors/Reserves or similar schemas). [2011\u201312; 2012\u201313; 2014; 2016 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-002]",
       "questionOnly": true
      }
     ]
    }
   ]
  },
  {
   "id": "db-mock-2",
   "title": "DBMS Mock Paper 2 (Provisional \u00b7 70 Marks)",
   "minutes": 180,
   "provisional": true,
   "pass": 28,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Validated Institutional MCQs)",
     "choose": 10,
     "marks": 1,
     "objective": true,
     "questions": [
      {
       "id": "db-m2-a1",
       "q": "Which one of the following refers to the data about data?",
       "options": [
        "Directory",
        "Sub-data",
        "Meta-data",
        "Data - warehouse"
       ],
       "correct": 2,
       "a": "Meta-data"
      },
      {
       "id": "db-m2-a2",
       "q": "A relation is in 1NF if all of its attributes are ___________.",
       "options": [
        "Multi-valued",
        "Atomic",
        "Non-atomic",
        "Null"
       ],
       "correct": 1,
       "a": "Atomic"
      },
      {
       "id": "db-m2-a3",
       "q": "The functional dependencies A->B and DB->C implies ____",
       "options": [
        "DB->A",
        "A->C",
        "DA->C",
        "B->A"
       ],
       "correct": 2,
       "a": "DA->C"
      },
      {
       "id": "db-m2-a4",
       "q": "Which of the following refers to the number of tuples in a relation?",
       "options": [
        "Entity",
        "Column",
        "Cardinality",
        "NOTA"
       ],
       "correct": 2,
       "a": "Cardinality"
      },
      {
       "id": "db-m2-a5",
       "q": "Tree structures are used to store data in:",
       "options": [
        "Network model",
        "Hierarchical model",
        "Relational model",
        "Object-oriented model"
       ],
       "correct": 1,
       "a": "Hierarchical model"
      },
      {
       "id": "db-m2-a6",
       "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
       "options": [
        "1NF",
        "2NF",
        "3NF",
        "BCNF"
       ],
       "correct": 1,
       "a": "2NF"
      },
      {
       "id": "db-m2-a7",
       "q": "Relational Algebra is a:",
       "options": [
        "Query language",
        "Procedural language",
        "Non-procedural language",
        "NOTA"
       ],
       "correct": 1,
       "a": "Procedural language"
      },
      {
       "id": "db-m2-a8",
       "q": "Relational Calculus is a:",
       "options": [
        "Query language",
        "Procedural language",
        "Non-procedural language",
        "NOTA"
       ],
       "correct": 2,
       "a": "Non-procedural language"
      },
      {
       "id": "db-m2-a9",
       "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
       "options": [
        "Select",
        "Project",
        "Union",
        "Intersection"
       ],
       "correct": 1,
       "a": "Project"
      },
      {
       "id": "db-m2-a10",
       "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
       "options": [
        "3NF",
        "4NF",
        "2NF",
        "BCNF"
       ],
       "correct": 1,
       "a": "4NF"
      }
     ]
    },
    {
     "title": "Group B \u00b7 Short Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 5,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m2-b1",
       "q": "What is a data dictionary/metadata repository? Explain its purpose in a DBMS. [2012\u201313; 2015; 2016; 2023; 2024 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-006]",
       "questionOnly": true
      },
      {
       "id": "db-m2-b2",
       "q": "Describe the major database models, including hierarchical, network, relational and object-oriented models. [2011\u201312; 2012\u201313; 2016; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-007]",
       "questionOnly": true
      },
      {
       "id": "db-m2-b3",
       "q": "Explain the ER model and its basic constructs. Identify the symbols used for entities, relationships and attributes. [2011\u201312; 2013; 2016; 2023; 2024; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-008]",
       "questionOnly": true
      },
      {
       "id": "db-m2-b4",
       "q": "Draw an ER diagram for a given real-world application, such as a hospital, registrar's office or supplier system. [2013; 2014; 2016; 2017\u201318; 2024 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-009]",
       "questionOnly": true
      },
      {
       "id": "db-m2-b5",
       "q": "Differentiate strong and weak entity types. Explain how a weak entity is represented in an ER model and relational schema. [2011\u201312; 2012\u201313; 2013; 2016; 2017\u201318; 2023; 2024 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-010]",
       "questionOnly": true
      }
     ]
    },
    {
     "title": "Group C \u00b7 Long Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 15,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m2-c1",
       "q": "Construct SQL queries using WHERE, LIKE, joins, grouping, aggregate functions and HAVING for a supplied schema. [2011\u201312; 2014; 2016; 2017\u201318; 2024; 2025; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-005]",
       "questionOnly": true
      },
      {
       "id": "db-m2-c2",
       "q": "Write SQL queries involving maximum/second-highest values, pattern matching, grouped results or multi-table retrieval. [2017\u201318; 2025; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-006]",
       "questionOnly": true
      },
      {
       "id": "db-m2-c3",
       "q": "Compute the closure of an attribute set under a given set of functional dependencies and identify candidate keys. [2012\u201313; 2013; 2014; 2015; 2017\u201318 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-010]",
       "questionOnly": true
      },
      {
       "id": "db-m2-c4",
       "q": "Find a minimal or canonical cover for a given set of functional dependencies, or test equivalence of two FD sets. [2012\u201313; 2015 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-012]",
       "questionOnly": true
      },
      {
       "id": "db-m2-c5",
       "q": "Define 1NF, 2NF and 3NF. Normalize a relation to 3NF using the supplied functional dependencies. [2011\u201312; 2012\u201313; 2013; 2014; 2015; 2016; 2017\u201318; 2023 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-014]",
       "questionOnly": true
      }
     ]
    }
   ]
  },
  {
   "id": "db-mock-3",
   "title": "DBMS Mock Paper 3 (Provisional \u00b7 70 Marks)",
   "minutes": 180,
   "provisional": true,
   "pass": 28,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Validated Institutional MCQs)",
     "choose": 10,
     "marks": 1,
     "objective": true,
     "questions": [
      {
       "id": "db-m3-a1",
       "q": "In which of the following formats is data stored in a database?",
       "options": [
        "Tabular",
        "Diagonal",
        "Columnar",
        "NOTA"
       ],
       "correct": 0,
       "a": "Tabular"
      },
      {
       "id": "db-m3-a2",
       "q": "Which of the following is the way to undo the effects of an aborted transaction?",
       "options": [
        "Compensation transaction",
        "Roll back",
        "Recovery",
        "Error control"
       ],
       "correct": 1,
       "a": "Roll back"
      },
      {
       "id": "db-m3-a3",
       "q": "Commit command can ensure _____________",
       "options": [
        "Atomicity",
        "Consistency",
        "Durability",
        "Isolation"
       ],
       "correct": 2,
       "a": "Durability"
      },
      {
       "id": "db-m3-a4",
       "q": "Serializability of concurrent transactions is ensured by ____________",
       "options": [
        "Locking",
        "Time-stamping",
        "Both (i) and (ii)",
        "NOTA"
       ],
       "correct": 2,
       "a": "Both (i) and (ii)"
      },
      {
       "id": "db-m3-a5",
       "q": "Which one of the following is a fundamental operation in RA?",
       "options": [
        "Natural Join",
        "Division",
        "Set Intersection",
        "Cross Product"
       ],
       "correct": 3,
       "a": "Cross Product"
      },
      {
       "id": "db-m3-a6",
       "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
       "options": [
        "Relational Schema",
        "Network Schema",
        "Hierarchical Schema",
        "All of these"
       ],
       "correct": 2,
       "a": "Hierarchical Schema"
      },
      {
       "id": "db-m3-a7",
       "q": "Which of the following is the full form of TCL?",
       "options": [
        "Ternary Control Language",
        "Transmission Control Language",
        "Transaction Control Language",
        "Transaction Central Language"
       ],
       "correct": 2,
       "a": "Transaction Control Language"
      },
      {
       "id": "db-m3-a8",
       "q": "A data dictionary does not provide information about",
       "options": [
        "The size of the database",
        "Who owns it",
        "Size of the disk storage device",
        "How data is used"
       ],
       "correct": 2,
       "a": "Size of the disk storage device"
      },
      {
       "id": "db-m3-a9",
       "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
       "options": [
        "Lossless-Join Decomposition",
        "Dependency Preserving",
        "Both (i) and (ii)",
        "None of these"
       ],
       "correct": 2,
       "a": "Both (i) and (ii)"
      },
      {
       "id": "db-m3-a10",
       "q": "Which of the following NOT a DDL statement?",
       "options": [
        "ALTER",
        "DROP",
        "CREATE",
        "SELECT"
       ],
       "correct": 3,
       "a": "SELECT"
      }
     ]
    },
    {
     "title": "Group B \u00b7 Short Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 5,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m3-b1",
       "q": "Define and distinguish super key, candidate key, primary key and foreign key, using examples. [2011\u201312; 2012\u201313; 2013; 2015; 2016; 2017\u201318; 2023; 2025 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-011]",
       "questionOnly": true
      },
      {
       "id": "db-m3-b2",
       "q": "Explain entity integrity and referential integrity constraints with suitable examples. [2011\u201312; 2012\u201313; 2013; 2014; 2024; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-012]",
       "questionOnly": true
      },
      {
       "id": "db-m3-b3",
       "q": "Explain generalization, specialization and aggregation in the extended ER model. [2012\u201313; 2014; 2025 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-013]",
       "questionOnly": true
      },
      {
       "id": "db-m3-b4",
       "q": "Differentiate DDL and DML. Classify commands such as CREATE, ALTER, INSERT, UPDATE, DELETE, GRANT and COMMIT. [2011\u201312; 2012\u201313; 2013; 2015; 2023; 2024; 2025; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U1-014]",
       "questionOnly": true
      },
      {
       "id": "db-m3-b5",
       "q": "Explain relational algebra and its fundamental operations. Illustrate selection, projection, union, set difference and Cartesian product. [2011\u201312; 2012\u201313; 2013; 2015; 2016; 2023; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-001]",
       "questionOnly": true
      }
     ]
    },
    {
     "title": "Group C \u00b7 Long Answer (Related MAKAUT PYQs \u00b7 Ungraded)",
     "choose": 3,
     "marks": 15,
     "ungraded": true,
     "questions": [
      {
       "id": "db-m3-c1",
       "q": "Define BCNF and compare it with 3NF. Decompose a relation into BCNF where required. [2012\u201313; 2013; 2014; 2015; 2016; 2017\u201318 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-015]",
       "questionOnly": true
      },
      {
       "id": "db-m3-c2",
       "q": "Explain query optimization and outline the steps or objectives of optimizing a query. [2015; 2023; 2024; 2026 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U2-019]",
       "questionOnly": true
      },
      {
       "id": "db-m3-c3",
       "q": "Differentiate dense and sparse indexes, or calculate index/block access costs for a given file organisation. [2015; 2025 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U3-002]",
       "questionOnly": true
      },
      {
       "id": "db-m3-c4",
       "q": "Explain B-tree structure and perform insertion/deletion for a specified tree order and key sequence. [2012\u201313; 2024 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U3-003]",
       "questionOnly": true
      },
      {
       "id": "db-m3-c5",
       "q": "Explain B+ tree organisation and perform insertion/deletion for a given order and key sequence. [2012\u201313; 2015; 2023 \u00b7 Related MAKAUT PYQ \u00b7 DBMS-U3-004]",
       "questionOnly": true
      }
     ]
    }
   ]
  }
 ]
});
