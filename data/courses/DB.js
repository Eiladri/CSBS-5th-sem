/* Database Management Systems (PCC-CSBS502). Format: docs/COURSE_SCHEMA.md
   Check with: node tools/courses/validate.cjs */
defineCourse({
 "schema": 1,
 "id": "db",
 "subject": "DB",
 "version": "1.2.0",
 "title": "Database Management Systems",
 "code": "PCC-CSBS502",
 "source": "Riti Kumari & curated academic lectures \u00b7 guided course",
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
   "id": "ns",
   "name": "NS Lectures / Nishanth"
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
   "name": "Prof. Dr. Jens Dittrich"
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
   "id": "telusko",
   "name": "Telusko (Navin Reddy)"
  },
  {
   "id": "oodb",
   "name": "DBMS Lecture Series"
  },
  {
   "id": "ddb",
   "name": "Distributed Systems Lectures"
  }
 ],
 "sources": [
  {
   "id": "rk1",
   "kind": "youtube",
   "ref": "scxc0FXp2rg",
   "educator": "rk",
   "title": "Complete DBMS in One Shot (Riti Kumari)"
  },
  {
   "id": "kg1",
   "kind": "youtube",
   "ref": "YRnjGeQbsHQ",
   "educator": "kg",
   "title": "Complete DBMS in One Shot (Semester)"
  },
  {
   "id": "kg2",
   "kind": "youtube",
   "ref": "FchQ6wZVqsA",
   "educator": "kg",
   "title": "Complete DBMS in One Shot (GATE)"
  },
  {
   "id": "ns1",
   "kind": "youtube",
   "ref": "49Urokq3k7A",
   "educator": "ns",
   "title": "DBMS Complete Unit 1"
  },
  {
   "id": "ns2",
   "kind": "youtube",
   "ref": "HUi06Zx9E2Q",
   "educator": "ns",
   "title": "DBMS Full Course: Query Processing & Recovery"
  },
  {
   "id": "gs-ic",
   "kind": "youtube",
   "ref": "YTJdBA9wZro",
   "educator": "gs",
   "title": "Integrity Constraints in Database"
  },
  {
   "id": "telusko-rdbms",
   "kind": "youtube",
   "ref": "HmwBPO8pxZs",
   "educator": "telusko",
   "title": "RDBMS Types: MySQL, Oracle, DB2, SQL Server"
  },
  {
   "id": "iitm-hash",
   "kind": "youtube",
   "ref": "yXK6yYwNJFw",
   "educator": "iitm",
   "title": "Static & Dynamic Hashing"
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
   "title": "Database Security: DAC, MAC, RBAC & SQL Injection"
  },
  {
   "id": "oodb-vid",
   "kind": "youtube",
   "ref": "M9AvE9MEilc",
   "educator": "oodb",
   "title": "Object-Oriented & Object-Relational DBMS"
  },
  {
   "id": "webdb-vid",
   "kind": "youtube",
   "ref": "CGDll6DHha0",
   "educator": "oodb",
   "title": "Web & Deductive Databases"
  },
  {
   "id": "ddb-vid",
   "kind": "youtube",
   "ref": "iyc_o509bXU",
   "educator": "ddb",
   "title": "Distributed Databases: Architecture, Fragmentation & Replication"
  },
  {
   "id": "gs-dw",
   "kind": "youtube",
   "ref": "NphMcnU8ymU",
   "educator": "gs",
   "title": "Data Warehousing, ETL, OLAP & Data Mining"
  }
 ],
 "media": {
  "kg1": {
   "title": "Complete DBMS in One Shot (Semester)",
   "source": "kg1",
   "provider": "youtube"
  },
  "kg2": {
   "title": "Complete DBMS in One Shot (GATE)",
   "source": "kg2",
   "provider": "youtube"
  },
  "ns1": {
   "title": "DBMS Complete Unit 1",
   "source": "ns1",
   "provider": "youtube"
  },
  "ns2": {
   "title": "DBMS Full Course: Query Processing & Recovery",
   "source": "ns2",
   "provider": "youtube"
  },
  "gs-ic": {
   "title": "Integrity Constraints in Database",
   "source": "gs-ic",
   "provider": "youtube"
  },
  "telusko-rdbms": {
   "title": "RDBMS Types: MySQL, Oracle, DB2, SQL Server",
   "source": "telusko-rdbms",
   "provider": "youtube"
  },
  "iitm-hash": {
   "title": "Static & Dynamic Hashing",
   "source": "iitm-hash",
   "provider": "youtube"
  },
  "jens-mvcc": {
   "title": "Multi-Version Concurrency Control (MVCC)",
   "source": "jens-mvcc",
   "provider": "youtube"
  },
  "lc-auth": {
   "title": "DBMS Data Security (Authentication & Authorization)",
   "source": "lc-auth",
   "provider": "youtube"
  },
  "ltb-sec": {
   "title": "Database Security: DAC, MAC, RBAC & SQL Injection",
   "source": "ltb-sec",
   "provider": "youtube"
  },
  "oodb-vid": {
   "title": "Object-Oriented & Object-Relational DBMS",
   "source": "oodb-vid",
   "provider": "youtube"
  },
  "webdb-vid": {
   "title": "Web & Deductive Databases",
   "source": "webdb-vid",
   "provider": "youtube"
  },
  "ddb-vid": {
   "title": "Distributed Databases: Architecture, Fragmentation & Replication",
   "source": "ddb-vid",
   "provider": "youtube"
  },
  "gs-dw": {
   "title": "Data Warehousing, ETL, OLAP & Data Mining",
   "source": "gs-dw",
   "provider": "youtube"
  },
  "rk1": {
   "title": "Complete DBMS in One Shot (Riti Kumari)",
   "source": "rk1",
   "provider": "youtube"
  }
 },
 "video": "rk1",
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
       "objective": "Understand and apply dbms fundamentals, abstraction, schema, independence, ddl & dml.",
       "clips": [
        "db-l01-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l01-0",
       "asset": "kg1",
       "title": "DBMS fundamentals, abstraction, schema, independence, DDL & DML",
       "start": 140,
       "end": 1316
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
       "objective": "Understand and apply entities, attributes, relationships, cardinality, weak entities, er & eer.",
       "clips": [
        "db-l02-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l02-0",
       "asset": "kg1",
       "title": "Entities, attributes, relationships, cardinality, weak entities, ER & EER",
       "start": 1316,
       "end": 3008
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
       "objective": "Understand and apply network, hierarchical, relational & object-oriented data models.",
       "clips": [
        "db-l03-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l03-0",
       "asset": "ns1",
       "title": "Network, hierarchical, relational & object-oriented data models",
       "start": 2291,
       "end": 3825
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
       "objective": "Understand and apply keys, domain constraints, entity & referential integrity.",
       "clips": [
        "db-l04-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l04-0",
       "asset": "gs-ic",
       "title": "Keys, domain constraints, entity & referential integrity",
       "start": 0,
       "end": 480
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u1",
    "title": "Chapter 1 Mastery Assessment",
    "pass": 6,
    "questions": [
     {
      "id": "db-mcq-001",
      "q": "Isolation means ______________",
      "options": [
       "\u200b Transaction must not interfere with each other",
       "\u200b Transaction must interfere with each other",
       "\u200b Transaction must be in a consistent state",
       "\u200b Transaction must be executed immediately"
      ],
      "ans": 0,
      "a": "\u200b Transaction must not interfere with each other",
      "marks": 1
     },
     {
      "id": "db-mcq-003",
      "q": "Object-oriented database is an alternative implementation of _______________ model.",
      "options": [
       "\u200b Logical",
       "\u200b Cross",
       "\u200b Relational",
       "\u200b linera"
      ],
      "ans": 2,
      "a": "\u200b Relational",
      "marks": 1
     },
     {
      "id": "db-mcq-004",
      "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
      "options": [
       "\u200b SELECT * FROM EMPINFO ORDER BY age;",
       "\u200b SELECT * FROM EMPINFO ORDER age;",
       "\u200b SELECT * FROM EMPINFO ORDER BY COLUMN"
      ],
      "ans": 0,
      "a": "\u200b SELECT * FROM EMPINFO ORDER BY age;",
      "marks": 1
     },
     {
      "id": "db-mcq-005",
      "q": "Which of the following is not the responsibility of DBA?",
      "options": [
       "\u200b Network maintenance",
       "\u200b Routine maintenance",
       "\u200b Schema definition",
       "\u200b Authorization for data access"
      ],
      "ans": 0,
      "a": "\u200b Network maintenance",
      "marks": 1
     },
     {
      "id": "db-mcq-006",
      "q": "A relation can have only one _______________ key.",
      "options": [
       "\u200b Candidate",
       "\u200b Primary",
       "\u200b Unique",
       "\u200b Foreign\u200b"
      ],
      "ans": 1,
      "a": "\u200b Primary",
      "marks": 1
     },
     {
      "id": "db-mcq-007",
      "q": "The overall structure of a database is called _____________",
      "options": [
       "\u200b Schema",
       "\u200b Instance",
       "\u200b Data Dictionary",
       "\u200b Data Abstraction"
      ],
      "ans": 0,
      "a": "\u200b Schema",
      "marks": 1
     },
     {
      "id": "db-mcq-008",
      "q": "Which of the following is the full form of DDL?",
      "options": [
       "\u200b Data Definition Language",
       "\u200b Data Derivation Language",
       "\u200b Detailed Data Language",
       "\u200b Dynamic Data Language"
      ],
      "ans": 0,
      "a": "\u200b Data Definition Language",
      "marks": 1
     },
     {
      "id": "db-mcq-009",
      "q": "Which of the following is used to represent the relationship between tables?",
      "options": [
       "\u200b Primary key",
       "\u200b Foreign key",
       "\u200b Super key",
       "\u200b Candidate key"
      ],
      "ans": 1,
      "a": "\u200b Foreign key",
      "marks": 1
     },
     {
      "id": "db-mcq-010",
      "q": "Which one of the following refers to the data about data?",
      "options": [
       "\u200b Directory",
       "\u200b Sub-data",
       "\u200b Meta-data",
       "\u200b Data - warehouse"
      ],
      "ans": 2,
      "a": "\u200b Meta-data",
      "marks": 1
     },
     {
      "id": "db-mcq-011",
      "q": "A relation is in 1NF if all of its attributes are ___________.",
      "options": [
       "\u200b Multi-valued",
       "\u200b Atomic",
       "\u200b Non-atomic",
       "\u200b Null\u200b \u200b"
      ],
      "ans": 1,
      "a": "\u200b Atomic",
      "marks": 1
     },
     {
      "id": "db-mcq-012",
      "q": "The functional dependencies A->B and DB->C implies ____",
      "options": [
       "\u200b DB->A",
       "\u200b A->C",
       "\u200b DA->C \u200b"
      ],
      "ans": 2,
      "a": "\u200b DA->C \u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-014",
      "q": "Tree structures are used to store data in:",
      "options": [
       "\u200b Network model",
       "\u200b Hierarchical model",
       "\u200b Relational model",
       "\u200b Object-oriented model"
      ],
      "ans": 1,
      "a": "\u200b Hierarchical model",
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
       "objective": "Understand and apply relational algebra operators, joins, division & solved problems.",
       "clips": [
        "db-l05-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l05-0",
       "asset": "kg1",
       "title": "Relational algebra operators, joins, division & solved problems",
       "start": 10148,
       "end": 11640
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
       "objective": "Understand and apply tuple and domain relational calculus.",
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
     ]
    },
    {
     "id": "db-l07",
     "title": "2.3 SQL3 and SQL operations",
     "topics": [
      {
       "id": "db-l07-t1",
       "title": "2.3 SQL3 and SQL operations",
       "objective": "Understand and apply sql3, ddl/dml, aggregation, joins, nested queries & views.",
       "clips": [
        "db-l07-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l07-0",
       "asset": "kg1",
       "title": "SQL3, DDL/DML, aggregation, joins, nested queries & views",
       "start": 11640,
       "end": 14874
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
       "objective": "Understand and apply comparison of mysql, oracle, ibm db2 & sql server.",
       "clips": [
        "db-l08-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l08-0",
       "asset": "telusko-rdbms",
       "title": "Comparison of MySQL, Oracle, IBM Db2 & SQL Server",
       "start": 0,
       "end": 360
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
       "objective": "Understand and apply functional dependencies, armstrong axioms & attribute closure.",
       "clips": [
        "db-l09-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l09-0",
       "asset": "kg2",
       "title": "Functional dependencies, Armstrong axioms & attribute closure",
       "start": 16938,
       "end": 18865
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
       "objective": "Understand and apply anomalies, 1nf, 2nf, 3nf, bcnf & higher normal forms.",
       "clips": [
        "db-l10-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l10-0",
       "asset": "kg2",
       "title": "Anomalies, 1NF, 2NF, 3NF, BCNF & higher normal forms",
       "start": 23698,
       "end": 25892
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
       "objective": "Understand and apply dependency preservation & lossless/lossy decomposition.",
       "clips": [
        "db-l11-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l11-0",
       "asset": "kg2",
       "title": "Dependency preservation & lossless/lossy decomposition",
       "start": 25892,
       "end": 28582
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
       "objective": "Understand and apply query processing, expression evaluation & equivalence rules.",
       "clips": [
        "db-l12-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l12-0",
       "asset": "ns2",
       "title": "Query processing, expression evaluation & equivalence rules",
       "start": 9073,
       "end": 9670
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
       "objective": "Understand and apply nested-loop, sort-merge, hash joins & query optimization.",
       "clips": [
        "db-l13-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l13-0",
       "asset": "ns2",
       "title": "Nested-loop, sort-merge, hash joins & query optimization",
       "start": 9670,
       "end": 10267
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u2",
    "title": "Chapter 2 Mastery Assessment",
    "pass": 6,
    "questions": [
     {
      "id": "db-mcq-015",
      "q": "Spurious tuples are generated in ___________",
      "options": [
       "\u200b Equi-join",
       "\u200b Theta-join",
       "\u200b Cartesian product \u200b",
       "\u200b Natural join\u200b"
      ],
      "ans": 2,
      "a": "\u200b Cartesian product \u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-016",
      "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
      "options": [
       "\u200b 1NF",
       "\u200b 2NF",
       "\u200b 3NF",
       "\u200b BCNF"
      ],
      "ans": 1,
      "a": "\u200b 2NF",
      "marks": 1
     },
     {
      "id": "db-mcq-017",
      "q": "Relational Algebra is a:",
      "options": [
       "\u200b Query language",
       "\u200b Procedural language \u200b\u200b",
       "\u200b Non-procedural language",
       "\u200b NOTA\u200b"
      ],
      "ans": 1,
      "a": "\u200b Procedural language \u200b\u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-018",
      "q": "Relational Calculus is a:",
      "options": [
       "\u200b Query language",
       "\u200b Procedural language \u200b",
       "\u200b Non-procedural language \u200b",
       "\u200b NOTA\u200b"
      ],
      "ans": 2,
      "a": "\u200b Non-procedural language \u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-019",
      "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
      "options": [
       "\u200b Select",
       "\u200b Project",
       "\u200b Union",
       "\u200b Intersection"
      ],
      "ans": 1,
      "a": "\u200b Project",
      "marks": 1
     },
     {
      "id": "db-mcq-021",
      "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
      "options": [
       "\u200b 3NF",
       "\u200b 4NF",
       "\u200b 2NF",
       "\u200b BCNF"
      ],
      "ans": 1,
      "a": "\u200b 4NF",
      "marks": 1
     },
     {
      "id": "db-mcq-022",
      "q": "In which of the following formats is data stored in a database?",
      "options": [
       "\u200b Tabular",
       "\u200b Diagonal",
       "\u200b Columnar",
       "\u200b NOTA"
      ],
      "ans": 0,
      "a": "\u200b Tabular",
      "marks": 1
     },
     {
      "id": "db-mcq-023",
      "q": "Which of the following is the way to undo the effects of an aborted transaction?",
      "options": [
       "\u200b Compensation transaction",
       "\u200b Roll back",
       "\u200b Recovery",
       "\u200b Error control"
      ],
      "ans": 1,
      "a": "\u200b Roll back",
      "marks": 1
     },
     {
      "id": "db-mcq-024",
      "q": "Commit command can ensure _____________",
      "options": [
       "\u200b Atomicity",
       "\u200b Consistency",
       "\u200b Durability",
       "\u200b Isolation\u200b"
      ],
      "ans": 2,
      "a": "\u200b Durability",
      "marks": 1
     },
     {
      "id": "db-mcq-025",
      "q": "Serializability of concurrent transactions is ensured by ____________",
      "options": [
       "\u200b Locking",
       "\u200b Time-stamping",
       "\u200b Both (i) and (ii)",
       "\u200b NOTA"
      ],
      "ans": 2,
      "a": "\u200b Both (i) and (ii)",
      "marks": 1
     },
     {
      "id": "db-mcq-026",
      "q": "Which one of the following is a fundamental operation in RA?",
      "options": [
       "\u200b Natural Join",
       "\u200b Division",
       "\u200b Set Intersection",
       "\u200b Cross Product"
      ],
      "ans": 3,
      "a": "\u200b Cross Product",
      "marks": 1
     },
     {
      "id": "db-mcq-027",
      "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
      "options": [
       "\u200b Relational Schema",
       "\u200b Network Schema",
       "\u200b Hierarchical Schema"
      ],
      "ans": 2,
      "a": "\u200b Hierarchical Schema",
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
       "objective": "Understand and apply file organization, primary, secondary, clustered & multilevel indices.",
       "clips": [
        "db-l14-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l14-0",
       "asset": "kg2",
       "title": "File organization, primary, secondary, clustered & multilevel indices",
       "start": 28582,
       "end": 31395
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
       "objective": "Understand and apply b-trees, b+ trees, operations & numerical problems.",
       "clips": [
        "db-l15-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l15-0",
       "asset": "kg2",
       "title": "B-trees, B+ trees, operations & numerical problems",
       "start": 31395,
       "end": 34293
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
       "objective": "Understand and apply hash functions, collisions, static & dynamic hashing.",
       "clips": [
        "db-l16-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l16-0",
       "asset": "iitm-hash",
       "title": "Hash functions, collisions, static & dynamic hashing",
       "start": 0,
       "end": 2249
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u3",
    "title": "Chapter 3 Mastery Assessment",
    "pass": 6,
    "questions": [
     {
      "id": "db-mcq-028",
      "q": "Which of the following is the full form of TCL?",
      "options": [
       "\u200b Ternary Control Language",
       "\u200b Transmission Control Language",
       "\u200b Transaction Control Language",
       "\u200b Transaction Central Language"
      ],
      "ans": 2,
      "a": "\u200b Transaction Control Language",
      "marks": 1
     },
     {
      "id": "db-mcq-029",
      "q": "Which of the following sets should be associated with a weak entity for a weak entity to be meaningful?",
      "options": [
       "\u200b Neighbor Set",
       "\u200b Strong Entity Set",
       "\u200b Owner Set",
       "\u200b Identifying Set"
      ],
      "ans": 3,
      "a": "\u200b Identifying Set",
      "marks": 1
     },
     {
      "id": "db-mcq-030",
      "q": "A data dictionary does not provide information about",
      "options": [
       "\u200b The size of the database",
       "\u200b Who owns it",
       "\u200b Size of the disk storage device",
       "\u200b How data is used"
      ],
      "ans": 2,
      "a": "\u200b Size of the disk storage device",
      "marks": 1
     },
     {
      "id": "db-mcq-031",
      "q": "F covers E implies",
      "options": [
       "\u200b Every FD in E is also in F+",
       "\u200b Every FD of F is also in E+",
       "\u200b Both (i) and (ii)",
       "\u200b None of these"
      ],
      "ans": 2,
      "a": "\u200b Both (i) and (ii)",
      "marks": 1
     },
     {
      "id": "db-mcq-033",
      "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
      "options": [
       "\u200b Lossless-Join Decomposition",
       "\u200b Dependency Preserving",
       "\u200b Both (i) and (ii)",
       "\u200b None of these"
      ],
      "ans": 2,
      "a": "\u200b Both (i) and (ii)",
      "marks": 1
     },
     {
      "id": "db-mcq-034",
      "q": "Which of the following NOT a DDL statement?",
      "options": [
       "\u200b ALTER",
       "\u200b DROP",
       "\u200b CREATE",
       "\u200b SELECT"
      ],
      "ans": 3,
      "a": "\u200b SELECT",
      "marks": 1
     },
     {
      "id": "db-mcq-036",
      "q": "In order to permanently remove all the data from the STUDENT table without changing its structure, you need to execute which of the following queries?",
      "options": [
       "\u200b DROP TABLE STUDENT;",
       "\u200b DELETE ALL FROM STUDENT;",
       "\u200b DROP ALL FROM STUDENT;",
       "\u200b DELETE FROM STUDENT;"
      ],
      "ans": 3,
      "a": "\u200b DELETE FROM STUDENT;",
      "marks": 1
     },
     {
      "id": "db-mcq-037",
      "q": "One of the short-comings of the file system is",
      "options": [
       "\u200b Data availability",
       "\u200b Fixed records",
       "\u200b Sequential records",
       "\u200b Lack of security"
      ],
      "ans": 3,
      "a": "\u200b Lack of security",
      "marks": 1
     },
     {
      "id": "db-mcq-038",
      "q": "BankID, AccountNumb -> Customer Customer -> BankID What is the highest normal form for the relation schema Bank?",
      "options": [
       "\u200b 1NF",
       "\u200b 2NF",
       "\u200b 3NF",
       "\u200b BCNF"
      ],
      "ans": 3,
      "a": "\u200b BCNF",
      "marks": 1
     },
     {
      "id": "db-mcq-040",
      "q": "Which one of the following may be specified as a multiple table constraint?",
      "options": [
       "\u200b UNIQUE",
       "\u200b ASSERTION",
       "\u200b CHECK",
       "\u200b TRIGGER"
      ],
      "ans": 0,
      "a": "\u200b UNIQUE",
      "marks": 1
     },
     {
      "id": "db-mcq-041",
      "q": "What is the name of a trigger that triggers itself?",
      "options": [
       "\u200b Triggering trigger",
       "\u200b Cascading trigger",
       "\u200b Mutating trigger",
       "\u200b NOTA"
      ],
      "ans": 0,
      "a": "\u200b Triggering trigger",
      "marks": 1
     },
     {
      "id": "db-mcq-042",
      "q": "books 5 seats and transaction T3 books 7 seats. If a schedule that is serializable is executed, the number of seats sold cannot be",
      "options": [
       "\u200b 7",
       "\u200b 8",
       "\u200b 10",
       "\u200b 12"
      ],
      "ans": 3,
      "a": "\u200b 12",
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
       "objective": "Understand and apply transaction states, acid, concurrency problems & schedules.",
       "clips": [
        "db-l17-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l17-0",
       "asset": "kg2",
       "title": "Transaction states, ACID, concurrency problems & schedules",
       "start": 1364,
       "end": 3730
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
       "objective": "Understand and apply conflict serializability, view serializability & recoverability.",
       "clips": [
        "db-l18-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l18-0",
       "asset": "kg2",
       "title": "Conflict serializability, view serializability & recoverability",
       "start": 3730,
       "end": 8046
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
       "objective": "Understand and apply shared/exclusive locks, 2pl, timestamp ordering & deadlocks.",
       "clips": [
        "db-l19-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l19-0",
       "asset": "kg2",
       "title": "Shared/exclusive locks, 2PL, timestamp ordering & deadlocks",
       "start": 8046,
       "end": 11454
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
       "objective": "Understand and apply multiversion & optimistic concurrency control.",
       "clips": [
        "db-l20-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l20-0",
       "asset": "jens-mvcc",
       "title": "Multiversion & optimistic concurrency control",
       "start": 0,
       "end": 600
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
       "objective": "Understand and apply failure types, log-based recovery, checkpoints, undo & redo.",
       "clips": [
        "db-l21-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l21-0",
       "asset": "ns2",
       "title": "Failure types, log-based recovery, checkpoints, undo & redo",
       "start": 11923,
       "end": 12580
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u4",
    "title": "Chapter 4 Mastery Assessment",
    "pass": 6,
    "questions": [
     {
      "id": "db-mcq-043",
      "q": "The concurrency control has the problem of ____________",
      "options": [
       "\u200b Lost Update",
       "\u200b Dirty Read",
       "\u200b Unrepeatable Read",
       "\u200b All of these"
      ],
      "ans": 3,
      "a": "\u200b All of these",
      "marks": 1
     },
     {
      "id": "db-mcq-044",
      "q": "NULL stands for ___________",
      "options": [
       "\u200b Zero",
       "\u200b Garbage",
       "\u200b Space",
       "\u200b Absence of any value"
      ],
      "ans": 3,
      "a": "\u200b Absence of any value",
      "marks": 1
     },
     {
      "id": "db-mcq-045",
      "q": "A table joined with itself is called _________________",
      "options": [
       "\u200b Join",
       "\u200b Outer-join",
       "\u200b Self-join"
      ],
      "ans": 2,
      "a": "\u200b Self-join",
      "marks": 1
     },
     {
      "id": "db-mcq-046",
      "q": "Domain can be defined as _______________",
      "options": [
       "\u200b Value of a field",
       "\u200b Value of a tuple",
       "\u200b Value of a table",
       "\u200b NOTA"
      ],
      "ans": 3,
      "a": "\u200b NOTA",
      "marks": 1
     },
     {
      "id": "db-mcq-048",
      "q": "\u2018Grant\u2019 command is an example of ________________",
      "options": [
       "\u200b DDL",
       "\u200b DCL",
       "\u200b DML",
       "\u200b DQL"
      ],
      "ans": 1,
      "a": "\u200b DCL",
      "marks": 1
     },
     {
      "id": "db-mcq-049",
      "q": "In R (A, B, C, D), if we get (AB)+ = {A, B, C, D), then AB is the _______________ key of R.",
      "options": [
       "\u200b Primary key",
       "\u200b Super key",
       "\u200b Candidate key",
       "\u200b Foreign key"
      ],
      "ans": 1,
      "a": "\u200b Super key",
      "marks": 1
     },
     {
      "id": "db-mcq-050",
      "q": "Concurrent processing of transaction will destroy",
      "options": [
       "\u200b Consistency",
       "\u200b Dependency",
       "\u200b Redundancy",
       "\u200b Integrity\u200b"
      ],
      "ans": 0,
      "a": "\u200b Consistency",
      "marks": 1
     },
     {
      "id": "db-mcq-051",
      "q": "The disadvantage of a serial is that",
      "options": [
       "\u200b It is time consuming",
       "\u200b Does not exploit concurrency",
       "\u200b Is consistent",
       "\u200b None of these\u200b \u200b"
      ],
      "ans": 1,
      "a": "\u200b Does not exploit concurrency",
      "marks": 1
     },
     {
      "id": "db-mcq-052",
      "q": "The instructions of a transaction are executed in _______ manner in a concurrent schedule.",
      "options": [
       "\u200b Interleaved",
       "\u200b Serial",
       "\u200b Overlapped",
       "\u200b All of these"
      ],
      "ans": 0,
      "a": "\u200b Interleaved",
      "marks": 1
     },
     {
      "id": "db-mcq-053",
      "q": "Conflict serializability can be tested using a",
      "options": [
       "\u200b Bar graph",
       "\u200b Pie Chart",
       "\u200b Precedence Graph",
       "\u200b State Chart Diagram"
      ],
      "ans": 2,
      "a": "\u200b Precedence Graph",
      "marks": 1
     },
     {
      "id": "db-mcq-054",
      "q": "Serializability can be implemented using",
      "options": [
       "\u200b Locks",
       "\u200b Indices",
       "\u200b Views",
       "\u200b Schedules"
      ],
      "ans": 0,
      "a": "\u200b Locks",
      "marks": 1
     },
     {
      "id": "db-mcq-055",
      "q": "If a transaction acquires a lock on a data item in X-mode, other transaction can perform",
      "options": [
       "\u200b Read",
       "\u200b Write",
       "\u200b Modify",
       "\u200b None"
      ],
      "ans": 3,
      "a": "\u200b None",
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
       "objective": "Understand and apply authentication and authorization in dbms.",
       "clips": [
        "db-l22-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l22-0",
       "asset": "lc-auth",
       "title": "Authentication and authorization in DBMS",
       "start": 0,
       "end": 360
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
       "objective": "Understand and apply discretionary, mandatory & role-based access control.",
       "clips": [
        "db-l23-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l23-0",
       "asset": "ltb-sec",
       "title": "Discretionary, mandatory & role-based access control",
       "start": 1246,
       "end": 1999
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
       "objective": "Understand and apply intrusion detection, sql injection & prevention.",
       "clips": [
        "db-l24-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l24-0",
       "asset": "ltb-sec",
       "title": "Intrusion detection, SQL injection & prevention",
       "start": 2000,
       "end": 3340
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u5",
    "title": "Chapter 5 Mastery Assessment",
    "pass": 6,
    "questions": [
     {
      "id": "db-mcq-056",
      "q": "What is the first phase of 2PL?",
      "options": [
       "\u200b Lock",
       "\u200b Unlock",
       "\u200b Upgrade",
       "\u200b Downgrade"
      ],
      "ans": 0,
      "a": "\u200b Lock",
      "marks": 1
     },
     {
      "id": "db-mcq-057",
      "q": "In graph based locking protocols, what data structure is used?",
      "options": [
       "\u200b Arbitrary graph",
       "\u200b Tree",
       "\u200b Arrays",
       "\u200b Stacks"
      ],
      "ans": 1,
      "a": "\u200b Tree",
      "marks": 1
     },
     {
      "id": "db-mcq-058",
      "q": "Each data item will have how many time-stamps?",
      "options": [
       "\u200b 2",
       "\u200b 3",
       "\u200b 4",
       "\u200b 0"
      ],
      "ans": 0,
      "a": "\u200b 2",
      "marks": 1
     },
     {
      "id": "db-mcq-059",
      "q": "A transaction is a",
      "options": [
       "\u200b set of programs",
       "\u200b set of instructions that can access and modify data \u200b",
       "\u200b set of data locks",
       "\u200b set of SQL operations"
      ],
      "ans": 1,
      "a": "\u200b set of instructions that can access and modify data \u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-060",
      "q": "Stable storage means",
      "options": [
       "\u200b Strong data on disk",
       "\u200b Strong data on tape",
       "\u200b Stored data in a book",
       "\u200b Stored on more than one storage media"
      ],
      "ans": 3,
      "a": "\u200b Stored on more than one storage media",
      "marks": 1
     },
     {
      "id": "db-mcq-061",
      "q": "When will a transaction ensure DB consistency?",
      "options": [
       "\u200b Before and after execution of a transaction",
       "\u200b During the execution of a transaction",
       "\u200b Both (a) and (b)",
       "\u200b None of these"
      ],
      "ans": 0,
      "a": "\u200b Before and after execution of a transaction",
      "marks": 1
     },
     {
      "id": "db-mcq-062",
      "q": "A transaction which is completely and successfully executed is known as _______________",
      "options": [
       "\u200b Committed",
       "\u200b Roll Back",
       "\u200b Aborted",
       "\u200b Started"
      ],
      "ans": 0,
      "a": "\u200b Committed",
      "marks": 1
     },
     {
      "id": "db-mcq-063",
      "q": "The \u2018undo\u2019 and \u2018redo\u2019 operations are adopted in:",
      "options": [
       "\u200b Log-based Recovery",
       "\u200b Shadow Paging",
       "\u200b Locking",
       "\u200b Transaction Execution"
      ],
      "ans": 0,
      "a": "\u200b Log-based Recovery",
      "marks": 1
     },
     {
      "id": "db-mcq-065",
      "q": "Old value of the data item is necessary in case of",
      "options": [
       "\u200b Deferred Update",
       "\u200b Immediate Update",
       "\u200b Shadow Paging",
       "\u200b Log-based recovery"
      ],
      "ans": 1,
      "a": "\u200b Immediate Update",
      "marks": 1
     },
     {
      "id": "db-mcq-066",
      "q": "Shadow paging technique",
      "options": [
       "\u200b Needs to maintain a log",
       "\u200b No log is required",
       "\u200b It is optional to have a log",
       "\u200b None of these"
      ],
      "ans": 1,
      "a": "\u200b No log is required",
      "marks": 1
     },
     {
      "id": "db-mcq-067",
      "q": "Shadow paging needs ______________ no. of page tables.",
      "options": [
       "\u200b 2",
       "\u200b 3",
       "\u200b 4",
       "\u200b 1"
      ],
      "ans": 0,
      "a": "\u200b 2",
      "marks": 1
     },
     {
      "id": "db-mcq-068",
      "q": "A file normally contains records pertaining to a single",
      "options": [
       "\u200b DB",
       "\u200b Tuple",
       "\u200b Table",
       "\u200b Index"
      ],
      "ans": 2,
      "a": "\u200b Table",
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
       "objective": "Understand and apply object-oriented & object-relational databases.",
       "clips": [
        "db-l25-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l25-0",
       "asset": "oodb-vid",
       "title": "Object-oriented & object-relational databases",
       "start": 0,
       "end": 480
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
       "objective": "Understand and apply logical, deductive & web databases.",
       "clips": [
        "db-l26-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l26-0",
       "asset": "webdb-vid",
       "title": "Logical, deductive & web databases",
       "start": 0,
       "end": 420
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
       "objective": "Understand and apply distributed databases, fragmentation, replication & transactions.",
       "clips": [
        "db-l27-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l27-0",
       "asset": "ddb-vid",
       "title": "Distributed databases, fragmentation, replication & transactions",
       "start": 0,
       "end": 540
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
       "objective": "Understand and apply data warehousing, etl, olap & data mining.",
       "clips": [
        "db-l28-0"
       ]
      }
     ],
     "clips": [
      {
       "id": "db-l28-0",
       "asset": "gs-dw",
       "title": "Data warehousing, ETL, OLAP & data mining",
       "start": 20,
       "end": 238
      }
     ]
    }
   ],
   "test": {
    "id": "test-db-u6",
    "title": "Chapter 6 Mastery Assessment",
    "pass": 7,
    "questions": [
     {
      "id": "db-mcq-069",
      "q": "Block size on disk and buffer size in main memory are",
      "options": [
       "\u200b Same and fixed",
       "\u200b Same and can vary",
       "\u200b Different and fixed",
       "\u200b Different and varying"
      ],
      "ans": 0,
      "a": "\u200b Same and fixed",
      "marks": 1
     },
     {
      "id": "db-mcq-070",
      "q": "Input and output between disk and RAM is in terms of",
      "options": [
       "\u200b Table",
       "\u200b Entire DB",
       "\u200b Block that contain contains the data",
       "\u200b Files containing data"
      ],
      "ans": 2,
      "a": "\u200b Block that contain contains the data",
      "marks": 1
     },
     {
      "id": "db-mcq-071",
      "q": "Defining data structures to store records into a file is the job of a",
      "options": [
       "\u200b File manager",
       "\u200b Buffer manager",
       "\u200b Disk manager",
       "\u200b Block manager"
      ],
      "ans": 0,
      "a": "\u200b File manager",
      "marks": 1
     },
     {
      "id": "db-mcq-072",
      "q": "Hashing technique is alternative to",
      "options": [
       "\u200b Normalization",
       "\u200b Buffering",
       "\u200b Indexing",
       "\u200b Querying"
      ],
      "ans": 2,
      "a": "\u200b Indexing",
      "marks": 1
     },
     {
      "id": "db-mcq-073",
      "q": "The following hashing scheme needs a directory structure",
      "options": [
       "\u200b Linear",
       "\u200b Extendible",
       "\u200b Internal",
       "\u200b Direct Hashing"
      ],
      "ans": 1,
      "a": "\u200b Extendible",
      "marks": 1
     },
     {
      "id": "db-mcq-074",
      "q": "When two records are hashed to the same address it is known as",
      "options": [
       "\u200b Match",
       "\u200b Collision \u200b \u200b"
      ],
      "ans": 1,
      "a": "\u200b Collision \u200b \u200b",
      "marks": 1
     },
     {
      "id": "db-mcq-075",
      "q": "A clustering index is defined on the fields which are of the type",
      "options": [
       "\u200b Non-key and ordering",
       "\u200b Non-key and non-ordering",
       "\u200b Key and ordering",
       "\u200b Key and non-ordering\u200b\u200b"
      ],
      "ans": 0,
      "a": "\u200b Non-key and ordering",
      "marks": 1
     },
     {
      "id": "db-mcq-076",
      "q": "Consider a B+ tree in which the maximum number of keys in a node is 5, what is the number of keys in any non-root node?",
      "options": [
       "\u200b 1",
       "\u200b 2",
       "\u200b 3",
       "\u200b 4"
      ],
      "ans": 1,
      "a": "\u200b 2",
      "marks": 1
     },
     {
      "id": "db-mcq-078",
      "q": "Which of the following statements is true about SQL injection?",
      "options": [
       "\u200b SQL injection is an Object Penetration Technique",
       "\u200b SQL injection is a Function Penetration Technique",
       "\u200b SQL injection is a Code Penetration Technique",
       "\u200b SQL injection is a Code Penetration Technique"
      ],
      "ans": 2,
      "a": "\u200b SQL injection is a Code Penetration Technique",
      "marks": 1
     },
     {
      "id": "db-mcq-079",
      "q": "Which of the following is true about the type of SQL Injection attack?",
      "options": [
       "\u200b Install malicious program",
       "\u200b Export valuable data",
       "\u200b Get user login detail",
       "\u200b All of the above"
      ],
      "ans": 3,
      "a": "\u200b All of the above",
      "marks": 1
     },
     {
      "id": "db-mcq-080",
      "q": "Question A relation can have only one _______________ key.",
      "options": [
       "Candidate",
       "Primary",
       "Unique",
       ""
      ],
      "ans": 1,
      "a": "Primary",
      "marks": 1
     },
     {
      "id": "db-mcq-081",
      "q": "Which of the following shapes represent an entity in an entity set?",
      "options": [
       "Circle",
       "Rectangle",
       "Ellipse",
       ""
      ],
      "ans": 1,
      "a": "Rectangle",
      "marks": 1
     },
     {
      "id": "db-mcq-082",
      "q": "Which of the following refers to the number of tuples in a relation?",
      "options": [
       "Entity",
       "Column",
       "Cardinality",
       ""
      ],
      "ans": 2,
      "a": "Cardinality",
      "marks": 1
     },
     {
      "id": "db-mcq-083",
      "q": "Question Relational Calculus is a:",
      "options": [
       "Query language",
       "Procedural language",
       "Non-procedural language",
       ""
      ],
      "ans": 2,
      "a": "Non-procedural language",
      "marks": 1
     },
     {
      "id": "db-mcq-084",
      "q": "Which of the following is true?",
      "options": [
       "A super key is always a candidate key.",
       "Every 3NF schema is also in BCNF.",
       "Generalization is a bottom-up design approach.",
       ""
      ],
      "ans": 2,
      "a": "Generalization is a bottom-up design approach.",
      "marks": 1
     }
    ]
   }
  }
 ],
 "questions": [
  {
   "id": "db-mcq-001",
   "q": "Isolation means ______________",
   "options": [
    "\u200b Transaction must not interfere with each other",
    "\u200b Transaction must interfere with each other",
    "\u200b Transaction must be in a consistent state",
    "\u200b Transaction must be executed immediately"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-002",
   "q": "Which of the following given statements possibly contains the error?",
   "options": [
    "\u200b select * from EMP where empid = 1003;",
    "\u200b select empid from EMP where empid = 1003;",
    "\u200b select empid from EMP;",
    "\u200b select empid where empid = 1009 and Lastname ="
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-003",
   "q": "Object-oriented database is an alternative implementation of _______________ model.",
   "options": [
    "\u200b Logical",
    "\u200b Cross",
    "\u200b Relational",
    "\u200b linera"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-004",
   "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
   "options": [
    "\u200b SELECT * FROM EMPINFO ORDER BY age;",
    "\u200b SELECT * FROM EMPINFO ORDER age;",
    "\u200b SELECT * FROM EMPINFO ORDER BY COLUMN"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-005",
   "q": "Which of the following is not the responsibility of DBA?",
   "options": [
    "\u200b Network maintenance",
    "\u200b Routine maintenance",
    "\u200b Schema definition",
    "\u200b Authorization for data access"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-006",
   "q": "A relation can have only one _______________ key.",
   "options": [
    "\u200b Candidate",
    "\u200b Primary",
    "\u200b Unique",
    "\u200b Foreign\u200b"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-007",
   "q": "The overall structure of a database is called _____________",
   "options": [
    "\u200b Schema",
    "\u200b Instance",
    "\u200b Data Dictionary",
    "\u200b Data Abstraction"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-008",
   "q": "Which of the following is the full form of DDL?",
   "options": [
    "\u200b Data Definition Language",
    "\u200b Data Derivation Language",
    "\u200b Detailed Data Language",
    "\u200b Dynamic Data Language"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-009",
   "q": "Which of the following is used to represent the relationship between tables?",
   "options": [
    "\u200b Primary key",
    "\u200b Foreign key",
    "\u200b Super key",
    "\u200b Candidate key"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-010",
   "q": "Which one of the following refers to the data about data?",
   "options": [
    "\u200b Directory",
    "\u200b Sub-data",
    "\u200b Meta-data",
    "\u200b Data - warehouse"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-011",
   "q": "A relation is in 1NF if all of its attributes are ___________.",
   "options": [
    "\u200b Multi-valued",
    "\u200b Atomic",
    "\u200b Non-atomic",
    "\u200b Null\u200b \u200b"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-012",
   "q": "The functional dependencies A->B and DB->C implies ____",
   "options": [
    "\u200b DB->A",
    "\u200b A->C",
    "\u200b DA->C \u200b"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-013",
   "q": "Sl. No. Unit/Module",
   "options": [
    "\u200b",
    "\u200b",
    "\u200b",
    "\u200b"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-014",
   "q": "Tree structures are used to store data in:",
   "options": [
    "\u200b Network model",
    "\u200b Hierarchical model",
    "\u200b Relational model",
    "\u200b Object-oriented model"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-015",
   "q": "Spurious tuples are generated in ___________",
   "options": [
    "\u200b Equi-join",
    "\u200b Theta-join",
    "\u200b Cartesian product \u200b",
    "\u200b Natural join\u200b"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-016",
   "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
   "options": [
    "\u200b 1NF",
    "\u200b 2NF",
    "\u200b 3NF",
    "\u200b BCNF"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-017",
   "q": "Relational Algebra is a:",
   "options": [
    "\u200b Query language",
    "\u200b Procedural language \u200b\u200b",
    "\u200b Non-procedural language",
    "\u200b NOTA\u200b"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-018",
   "q": "Relational Calculus is a:",
   "options": [
    "\u200b Query language",
    "\u200b Procedural language \u200b",
    "\u200b Non-procedural language \u200b",
    "\u200b NOTA\u200b"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-019",
   "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
   "options": [
    "\u200b Select",
    "\u200b Project",
    "\u200b Union",
    "\u200b Intersection"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-020",
   "q": "Sl. No. Unit/Module Question",
   "options": [
    "\u200b",
    "\u200b",
    "\u200b",
    "\u200b"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-021",
   "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
   "options": [
    "\u200b 3NF",
    "\u200b 4NF",
    "\u200b 2NF",
    "\u200b BCNF"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-022",
   "q": "In which of the following formats is data stored in a database?",
   "options": [
    "\u200b Tabular",
    "\u200b Diagonal",
    "\u200b Columnar",
    "\u200b NOTA"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-023",
   "q": "Which of the following is the way to undo the effects of an aborted transaction?",
   "options": [
    "\u200b Compensation transaction",
    "\u200b Roll back",
    "\u200b Recovery",
    "\u200b Error control"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-024",
   "q": "Commit command can ensure _____________",
   "options": [
    "\u200b Atomicity",
    "\u200b Consistency",
    "\u200b Durability",
    "\u200b Isolation\u200b"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-025",
   "q": "Serializability of concurrent transactions is ensured by ____________",
   "options": [
    "\u200b Locking",
    "\u200b Time-stamping",
    "\u200b Both (i) and (ii)",
    "\u200b NOTA"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-026",
   "q": "Which one of the following is a fundamental operation in RA?",
   "options": [
    "\u200b Natural Join",
    "\u200b Division",
    "\u200b Set Intersection",
    "\u200b Cross Product"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-027",
   "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
   "options": [
    "\u200b Relational Schema",
    "\u200b Network Schema",
    "\u200b Hierarchical Schema"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-028",
   "q": "Which of the following is the full form of TCL?",
   "options": [
    "\u200b Ternary Control Language",
    "\u200b Transmission Control Language",
    "\u200b Transaction Control Language",
    "\u200b Transaction Central Language"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-029",
   "q": "Which of the following sets should be associated with a weak entity for a weak entity to be meaningful?",
   "options": [
    "\u200b Neighbor Set",
    "\u200b Strong Entity Set",
    "\u200b Owner Set",
    "\u200b Identifying Set"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-030",
   "q": "A data dictionary does not provide information about",
   "options": [
    "\u200b The size of the database",
    "\u200b Who owns it",
    "\u200b Size of the disk storage device",
    "\u200b How data is used"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-031",
   "q": "F covers E implies",
   "options": [
    "\u200b Every FD in E is also in F+",
    "\u200b Every FD of F is also in E+",
    "\u200b Both (i) and (ii)",
    "\u200b None of these"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-032",
   "q": "Additional schema for relationship set is essential for",
   "options": [
    "\u200b 1:1 relationship",
    "\u200b 1:N relationship",
    "\u200b N:1 relationship",
    "\u200b N:M relationship"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-033",
   "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
   "options": [
    "\u200b Lossless-Join Decomposition",
    "\u200b Dependency Preserving",
    "\u200b Both (i) and (ii)",
    "\u200b None of these"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-034",
   "q": "Which of the following NOT a DDL statement?",
   "options": [
    "\u200b ALTER",
    "\u200b DROP",
    "\u200b CREATE",
    "\u200b SELECT"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-035",
   "q": "Which of the following is correct?",
   "options": [
    "\u200b An SQL query automatically eliminates duplicates.",
    "\u200b An SQL query will not work if there are no indices on"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-036",
   "q": "In order to permanently remove all the data from the STUDENT table without changing its structure, you need to execute which of the following queries?",
   "options": [
    "\u200b DROP TABLE STUDENT;",
    "\u200b DELETE ALL FROM STUDENT;",
    "\u200b DROP ALL FROM STUDENT;",
    "\u200b DELETE FROM STUDENT;"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-037",
   "q": "One of the short-comings of the file system is",
   "options": [
    "\u200b Data availability",
    "\u200b Fixed records",
    "\u200b Sequential records",
    "\u200b Lack of security"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-038",
   "q": "BankID, AccountNumb -> Customer Customer -> BankID What is the highest normal form for the relation schema Bank?",
   "options": [
    "\u200b 1NF",
    "\u200b 2NF",
    "\u200b 3NF",
    "\u200b BCNF"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-039",
   "q": "Error Control Sl. No. Unit/Module Question",
   "options": [
    "\u200b",
    "\u200b",
    "\u200b",
    "\u200b"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-040",
   "q": "Which one of the following may be specified as a multiple table constraint?",
   "options": [
    "\u200b UNIQUE",
    "\u200b ASSERTION",
    "\u200b CHECK",
    "\u200b TRIGGER"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-041",
   "q": "What is the name of a trigger that triggers itself?",
   "options": [
    "\u200b Triggering trigger",
    "\u200b Cascading trigger",
    "\u200b Mutating trigger",
    "\u200b NOTA"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-042",
   "q": "books 5 seats and transaction T3 books 7 seats. If a schedule that is serializable is executed, the number of seats sold cannot be",
   "options": [
    "\u200b 7",
    "\u200b 8",
    "\u200b 10",
    "\u200b 12"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-043",
   "q": "The concurrency control has the problem of ____________",
   "options": [
    "\u200b Lost Update",
    "\u200b Dirty Read",
    "\u200b Unrepeatable Read",
    "\u200b All of these"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-044",
   "q": "NULL stands for ___________",
   "options": [
    "\u200b Zero",
    "\u200b Garbage",
    "\u200b Space",
    "\u200b Absence of any value"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-045",
   "q": "A table joined with itself is called _________________",
   "options": [
    "\u200b Join",
    "\u200b Outer-join",
    "\u200b Self-join"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-046",
   "q": "Domain can be defined as _______________",
   "options": [
    "\u200b Value of a field",
    "\u200b Value of a tuple",
    "\u200b Value of a table",
    "\u200b NOTA"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-047",
   "q": "In SQL, if we apply both where and having after group by then,",
   "options": [
    "\u200b It givers an error",
    "\u200b Both are applied on tuples",
    "\u200b Where applied on tuples and having on groups",
    "\u200b Only one works"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-048",
   "q": "\u2018Grant\u2019 command is an example of ________________",
   "options": [
    "\u200b DDL",
    "\u200b DCL",
    "\u200b DML",
    "\u200b DQL"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-049",
   "q": "In R (A, B, C, D), if we get (AB)+ = {A, B, C, D), then AB is the _______________ key of R.",
   "options": [
    "\u200b Primary key",
    "\u200b Super key",
    "\u200b Candidate key",
    "\u200b Foreign key"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 1 (DBMS).pdf",
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-050",
   "q": "Concurrent processing of transaction will destroy",
   "options": [
    "\u200b Consistency",
    "\u200b Dependency",
    "\u200b Redundancy",
    "\u200b Integrity\u200b"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-051",
   "q": "The disadvantage of a serial is that",
   "options": [
    "\u200b It is time consuming",
    "\u200b Does not exploit concurrency",
    "\u200b Is consistent",
    "\u200b None of these\u200b \u200b"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-052",
   "q": "The instructions of a transaction are executed in _______ manner in a concurrent schedule.",
   "options": [
    "\u200b Interleaved",
    "\u200b Serial",
    "\u200b Overlapped",
    "\u200b All of these"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-053",
   "q": "Conflict serializability can be tested using a",
   "options": [
    "\u200b Bar graph",
    "\u200b Pie Chart",
    "\u200b Precedence Graph",
    "\u200b State Chart Diagram"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-054",
   "q": "Serializability can be implemented using",
   "options": [
    "\u200b Locks",
    "\u200b Indices",
    "\u200b Views",
    "\u200b Schedules"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-055",
   "q": "If a transaction acquires a lock on a data item in X-mode, other transaction can perform",
   "options": [
    "\u200b Read",
    "\u200b Write",
    "\u200b Modify",
    "\u200b None"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-056",
   "q": "What is the first phase of 2PL?",
   "options": [
    "\u200b Lock",
    "\u200b Unlock",
    "\u200b Upgrade",
    "\u200b Downgrade"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-057",
   "q": "In graph based locking protocols, what data structure is used?",
   "options": [
    "\u200b Arbitrary graph",
    "\u200b Tree",
    "\u200b Arrays",
    "\u200b Stacks"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-058",
   "q": "Each data item will have how many time-stamps?",
   "options": [
    "\u200b 2",
    "\u200b 3",
    "\u200b 4",
    "\u200b 0"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-059",
   "q": "A transaction is a",
   "options": [
    "\u200b set of programs",
    "\u200b set of instructions that can access and modify data \u200b",
    "\u200b set of data locks",
    "\u200b set of SQL operations"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-060",
   "q": "Stable storage means",
   "options": [
    "\u200b Strong data on disk",
    "\u200b Strong data on tape",
    "\u200b Stored data in a book",
    "\u200b Stored on more than one storage media"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-061",
   "q": "When will a transaction ensure DB consistency?",
   "options": [
    "\u200b Before and after execution of a transaction",
    "\u200b During the execution of a transaction",
    "\u200b Both (a) and (b)",
    "\u200b None of these"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-062",
   "q": "A transaction which is completely and successfully executed is known as _______________",
   "options": [
    "\u200b Committed",
    "\u200b Roll Back",
    "\u200b Aborted",
    "\u200b Started"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-063",
   "q": "The \u2018undo\u2019 and \u2018redo\u2019 operations are adopted in:",
   "options": [
    "\u200b Log-based Recovery",
    "\u200b Shadow Paging",
    "\u200b Locking",
    "\u200b Transaction Execution"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-064",
   "q": "13. Sl. No. Unit/Module Question",
   "options": [
    "\u200b",
    "\u200b",
    "\u200b",
    "\u200b"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-065",
   "q": "Old value of the data item is necessary in case of",
   "options": [
    "\u200b Deferred Update",
    "\u200b Immediate Update",
    "\u200b Shadow Paging",
    "\u200b Log-based recovery"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-066",
   "q": "Shadow paging technique",
   "options": [
    "\u200b Needs to maintain a log",
    "\u200b No log is required",
    "\u200b It is optional to have a log",
    "\u200b None of these"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-067",
   "q": "Shadow paging needs ______________ no. of page tables.",
   "options": [
    "\u200b 2",
    "\u200b 3",
    "\u200b 4",
    "\u200b 1"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-068",
   "q": "A file normally contains records pertaining to a single",
   "options": [
    "\u200b DB",
    "\u200b Tuple",
    "\u200b Table",
    "\u200b Index"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-069",
   "q": "Block size on disk and buffer size in main memory are",
   "options": [
    "\u200b Same and fixed",
    "\u200b Same and can vary",
    "\u200b Different and fixed",
    "\u200b Different and varying"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-070",
   "q": "Input and output between disk and RAM is in terms of",
   "options": [
    "\u200b Table",
    "\u200b Entire DB",
    "\u200b Block that contain contains the data",
    "\u200b Files containing data"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-071",
   "q": "Defining data structures to store records into a file is the job of a",
   "options": [
    "\u200b File manager",
    "\u200b Buffer manager",
    "\u200b Disk manager",
    "\u200b Block manager"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-072",
   "q": "Hashing technique is alternative to",
   "options": [
    "\u200b Normalization",
    "\u200b Buffering",
    "\u200b Indexing",
    "\u200b Querying"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-073",
   "q": "The following hashing scheme needs a directory structure",
   "options": [
    "\u200b Linear",
    "\u200b Extendible",
    "\u200b Internal",
    "\u200b Direct Hashing"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-074",
   "q": "When two records are hashed to the same address it is known as",
   "options": [
    "\u200b Match",
    "\u200b Collision \u200b \u200b"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-075",
   "q": "A clustering index is defined on the fields which are of the type",
   "options": [
    "\u200b Non-key and ordering",
    "\u200b Non-key and non-ordering",
    "\u200b Key and ordering",
    "\u200b Key and non-ordering\u200b\u200b"
   ],
   "ans": 0,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-076",
   "q": "Consider a B+ tree in which the maximum number of keys in a node is 5, what is the number of keys in any non-root node?",
   "options": [
    "\u200b 1",
    "\u200b 2",
    "\u200b 3",
    "\u200b 4"
   ],
   "ans": 1,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-077",
   "q": "An index is clustered if",
   "options": [
    "\u200b It is on a set of fields that form a candidate key",
    "\u200b It is on a set of fields that include a primary key",
    "\u200b The data records of the file are organized in the same"
   ],
   "ans": null,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-078",
   "q": "Which of the following statements is true about SQL injection?",
   "options": [
    "\u200b SQL injection is an Object Penetration Technique",
    "\u200b SQL injection is a Function Penetration Technique",
    "\u200b SQL injection is a Code Penetration Technique",
    "\u200b SQL injection is a Code Penetration Technique"
   ],
   "ans": 2,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-079",
   "q": "Which of the following is true about the type of SQL Injection attack?",
   "options": [
    "\u200b Install malicious program",
    "\u200b Export valuable data",
    "\u200b Get user login detail",
    "\u200b All of the above"
   ],
   "ans": 3,
   "sources": [
    "MCQ SET 2 (DBMS).pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-080",
   "q": "Question A relation can have only one _______________ key.",
   "options": [
    "Candidate",
    "Primary",
    "Unique",
    ""
   ],
   "ans": 1,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 2
  },
  {
   "id": "db-mcq-081",
   "q": "Which of the following shapes represent an entity in an entity set?",
   "options": [
    "Circle",
    "Rectangle",
    "Ellipse",
    ""
   ],
   "ans": 1,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 3
  },
  {
   "id": "db-mcq-082",
   "q": "Which of the following refers to the number of tuples in a relation?",
   "options": [
    "Entity",
    "Column",
    "Cardinality",
    ""
   ],
   "ans": 2,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 4
  },
  {
   "id": "db-mcq-083",
   "q": "Question Relational Calculus is a:",
   "options": [
    "Query language",
    "Procedural language",
    "Non-procedural language",
    ""
   ],
   "ans": 2,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 5
  },
  {
   "id": "db-mcq-084",
   "q": "Which of the following is true?",
   "options": [
    "A super key is always a candidate key.",
    "Every 3NF schema is also in BCNF.",
    "Generalization is a bottom-up design approach.",
    ""
   ],
   "ans": 2,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": true,
   "kind": "mcq",
   "unit": 6
  },
  {
   "id": "db-mcq-085",
   "q": "available. The transaction T1 books 3 seats, transaction T2 books 5 seats and transaction T3 books 7 seats. If a schedule that is serializable is executed, the number of seats sold cannot be",
   "options": [
    "7",
    "8",
    "10",
    ""
   ],
   "ans": null,
   "sources": [
    "Module 1, 2, 3, 4.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 1
  },
  {
   "id": "db-mcq-086",
   "q": "2PL II. Time-Stamp based Locking Protocol",
   "options": [
    "",
    "",
    "",
    ""
   ],
   "ans": null,
   "sources": [
    "Module 3, 4, 5.pdf"
   ],
   "verified": false,
   "kind": "mcq",
   "unit": 2
  }
 ],
 "mocks": [
  {
   "id": "db-mock-1",
   "title": "DBMS Mock Paper 1 (Provisional)",
   "minutes": 180,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Provisional)",
     "choose": 10,
     "marks": 1,
     "questions": [
      {
       "id": "db-m1-q1",
       "q": "Isolation means ______________",
       "a": "\u200b Transaction must not interfere with each other"
      },
      {
       "id": "db-m1-q2",
       "q": "Object-oriented database is an alternative implementation of _______________ model.",
       "a": "\u200b Relational"
      },
      {
       "id": "db-m1-q3",
       "q": "Which query is used for sorting data that retrieves all the fields from the EMPINFO table and lists them in an ascending order?",
       "a": "\u200b SELECT * FROM EMPINFO ORDER BY age;"
      },
      {
       "id": "db-m1-q4",
       "q": "Which of the following is not the responsibility of DBA?",
       "a": "\u200b Network maintenance"
      },
      {
       "id": "db-m1-q5",
       "q": "A relation can have only one _______________ key.",
       "a": "\u200b Primary"
      },
      {
       "id": "db-m1-q6",
       "q": "The overall structure of a database is called _____________",
       "a": "\u200b Schema"
      },
      {
       "id": "db-m1-q7",
       "q": "Which of the following is the full form of DDL?",
       "a": "\u200b Data Definition Language"
      },
      {
       "id": "db-m1-q8",
       "q": "Which of the following is used to represent the relationship between tables?",
       "a": "\u200b Foreign key"
      },
      {
       "id": "db-m1-q9",
       "q": "Which one of the following refers to the data about data?",
       "a": "\u200b Meta-data"
      },
      {
       "id": "db-m1-q10",
       "q": "A relation is in 1NF if all of its attributes are ___________.",
       "a": "\u200b Atomic"
      }
     ]
    }
   ],
   "pass": 5
  },
  {
   "id": "db-mock-2",
   "title": "DBMS Mock Paper 2 (Provisional)",
   "minutes": 180,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Provisional)",
     "choose": 10,
     "marks": 1,
     "questions": [
      {
       "id": "db-m2-q1",
       "q": "The functional dependencies A->B and DB->C implies ____",
       "a": "\u200b DA->C \u200b"
      },
      {
       "id": "db-m2-q2",
       "q": "Tree structures are used to store data in:",
       "a": "\u200b Hierarchical model"
      },
      {
       "id": "db-m2-q3",
       "q": "Spurious tuples are generated in ___________",
       "a": "\u200b Cartesian product \u200b"
      },
      {
       "id": "db-m2-q4",
       "q": "A normal form in which every non-prime attribute is fully-functionally dependent on the prime attribute is known as ___________________",
       "a": "\u200b 2NF"
      },
      {
       "id": "db-m2-q5",
       "q": "Relational Algebra is a:",
       "a": "\u200b Procedural language \u200b\u200b"
      },
      {
       "id": "db-m2-q6",
       "q": "Relational Calculus is a:",
       "a": "\u200b Non-procedural language \u200b"
      },
      {
       "id": "db-m2-q7",
       "q": "Which of the following operations is used if we are interested in only certain columns of a table?",
       "a": "\u200b Project"
      },
      {
       "id": "db-m2-q8",
       "q": "The normal form which satisfies multivalued dependencies and which is in BCNF is ________________",
       "a": "\u200b 4NF"
      },
      {
       "id": "db-m2-q9",
       "q": "In which of the following formats is data stored in a database?",
       "a": "\u200b Tabular"
      },
      {
       "id": "db-m2-q10",
       "q": "Which of the following is the way to undo the effects of an aborted transaction?",
       "a": "\u200b Roll back"
      }
     ]
    }
   ],
   "pass": 5
  },
  {
   "id": "db-mock-3",
   "title": "DBMS Mock Paper 3 (Provisional)",
   "minutes": 180,
   "groups": [
    {
     "title": "Group A \u00b7 Objective (Provisional)",
     "choose": 10,
     "marks": 1,
     "questions": [
      {
       "id": "db-m3-q1",
       "q": "Commit command can ensure _____________",
       "a": "\u200b Durability"
      },
      {
       "id": "db-m3-q2",
       "q": "Serializability of concurrent transactions is ensured by ____________",
       "a": "\u200b Both (i) and (ii)"
      },
      {
       "id": "db-m3-q3",
       "q": "Which one of the following is a fundamental operation in RA?",
       "a": "\u200b Cross Product"
      },
      {
       "id": "db-m3-q4",
       "q": "Which of the following establishes a top-to-bottom relationship amongst the items?",
       "a": "\u200b Hierarchical Schema"
      },
      {
       "id": "db-m3-q5",
       "q": "Which of the following is the full form of TCL?",
       "a": "\u200b Transaction Control Language"
      },
      {
       "id": "db-m3-q6",
       "q": "Which of the following sets should be associated with a weak entity for a weak entity to be meaningful?",
       "a": "\u200b Identifying Set"
      },
      {
       "id": "db-m3-q7",
       "q": "A data dictionary does not provide information about",
       "a": "\u200b Size of the disk storage device"
      },
      {
       "id": "db-m3-q8",
       "q": "F covers E implies",
       "a": "\u200b Both (i) and (ii)"
      },
      {
       "id": "db-m3-q9",
       "q": "The relation R = (A, B, C) and set of functional dependencies, F = {A->B, B->C}, R is decomposed in 2 different ways, R1 = {A, B} and R2 = {B, C}. This is ______________",
       "a": "\u200b Both (i) and (ii)"
      },
      {
       "id": "db-m3-q10",
       "q": "Which of the following NOT a DDL statement?",
       "a": "\u200b SELECT"
      }
     ]
    }
   ],
   "pass": 5
  }
 ]
});
