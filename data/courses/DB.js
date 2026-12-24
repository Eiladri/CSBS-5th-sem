/* Database Management Systems (PCC-CSBS502). Format: docs/COURSE_SCHEMA.md
   Check with: node tools/courses/validate.cjs */
defineCourse({
 "schema": 1,
 "id": "db",
 "subject": "DB",
 "version": "1.1.0",
 "title": "Database Management Systems",
 "code": "PCC-CSBS502",
 "source": "KnowledgeGATE & curated academic lectures \u00b7 guided course",
 "educators": [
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
  }
 },
 "video": "kg1",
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
  }
 ]
});
