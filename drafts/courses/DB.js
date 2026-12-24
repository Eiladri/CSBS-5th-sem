/* DBMS. DRAFT: this folder is never deployed and students cannot see it.
   Chapter times and topics come from data/subjects/DB.js and the video's published chapter list.
   The last chapter ends with the video (5:33:30). Practice tasks come from data/schedule.js.
   Before publishing: permission to host the video, the file on Drive, and a check of every segment.
   Format: docs/COURSE_SCHEMA.md. Check with: node tools/courses/validate.cjs */
defineCourse({
 schema: 1,
 id: "db",
 subject: "DB",
 version: "0.1.0",
 title: "Database Management Systems",
 code: "PCC-CSBS 502",
 source: "KnowledgeGATE · guided course",
 educators: [{ id: "kg", name: "KnowledgeGATE by Sanchit Sir" }],
 sources: [{ id: "kg-oneshot", kind: "youtube", ref: "YRnjGeQbsHQ", educator: "kg", title: "DBMS Semester One Shot" }],
 media: {
  "db-lecture": { title: "DBMS Semester One Shot", source: "kg-oneshot", provider: "youtube", duration: 20010 }
 },
 video: "db-lecture",
 resources: {
  playlist: { title: "KnowledgeGATE detailed playlist", label: "Detailed playlist", url: "https://www.youtube.com/playlist?list=PLmXKhU9FNesR1rSES7oLdJaNFgmuj0SYV" },
  syllabus: { title: "Official syllabus", label: "Official syllabus", url: "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf" }
 },
 library: {
  note: "One lecture covers part of PCC-CSBS 502. The syllabus check below lists what it does not teach.",
  links: [{ to: "playlist" }, { to: "syllabus" }]
 },
 // Matched to the lecture's chapter list only. An empty list means the chapter list does not name the topic.
 syllabus: {
  source: "MAKAUT PCC-CSBS 502",
  url: "https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf",
  note: "The official PCC-CSBS 502 syllabus against the lecture's published chapter list.",
  items: [
   { unit: 1, title: "Data abstraction and data independence", lessons: ["db-l01"] },
   { unit: 1, title: "Data definition and manipulation languages (DDL, DML)", lessons: ["db-l07"] },
   { unit: 1, title: "Entity-relationship model", lessons: ["db-l02"] },
   { unit: 1, title: "Network data model", lessons: [] },
   { unit: 1, title: "Relational data model", lessons: ["db-l03"] },
   { unit: 1, title: "Object-oriented data model", lessons: [] },
   { unit: 1, title: "Integrity constraints", lessons: [] },
   { unit: 2, title: "Relational algebra", lessons: ["db-l06"] },
   { unit: 2, title: "Tuple and domain relational calculus", lessons: ["db-l08"] },
   { unit: 2, title: "SQL: DDL and DML constructs", lessons: ["db-l07"] },
   { unit: 2, title: "Open source and commercial DBMS: MySQL, Oracle, DB2, SQL Server", lessons: [] },
   { unit: 2, title: "Data dependency and Armstrong's axioms", lessons: ["db-l03"] },
   { unit: 2, title: "Normal forms", lessons: ["db-l04"] },
   { unit: 2, title: "Dependency preservation and lossless design", lessons: ["db-l04"] },
   { unit: 2, title: "Evaluation of relational algebra expressions", lessons: [] },
   { unit: 2, title: "Query equivalence", lessons: [] },
   { unit: 2, title: "Join strategies", lessons: [] },
   { unit: 2, title: "Query optimization algorithms", lessons: [] },
   { unit: 3, title: "Indices", lessons: ["db-l05"] },
   { unit: 3, title: "B-trees", lessons: ["db-l05"] },
   { unit: 3, title: "Hashing", lessons: [] },
   { unit: 4, title: "ACID properties", lessons: ["db-l09"] },
   { unit: 4, title: "Serializability of scheduling", lessons: ["db-l09"] },
   { unit: 4, title: "Locking and timestamp based schedulers", lessons: ["db-l10"] },
   { unit: 4, title: "Optimistic concurrency control", lessons: ["db-l10"] },
   { unit: 4, title: "Multiversion concurrency control", lessons: [] },
   { unit: 4, title: "Database recovery", lessons: ["db-l10"] },
   { unit: 5, title: "Authentication", lessons: [] },
   { unit: 5, title: "Authorization and access control", lessons: [] },
   { unit: 5, title: "DAC, MAC and RBAC models", lessons: [] },
   { unit: 5, title: "Intrusion detection", lessons: [] },
   { unit: 5, title: "SQL injection", lessons: [] },
   { unit: 6, title: "Object-oriented and object-relational databases", lessons: [] },
   { unit: 6, title: "Logical databases", lessons: [] },
   { unit: 6, title: "Web databases", lessons: [] },
   { unit: 6, title: "Distributed databases", lessons: [] },
   { unit: 6, title: "Data warehousing and data mining", lessons: [] }
  ]
 },
 // One entry per DBMS session in data/schedule.js. null: the lecture does not teach that session.
 sessions: ["db-l01", "db-l02", "db-l06", "db-l03", "db-l04", "db-l04", null, "db-l05", "db-l09", "db-l10", "db-l10", null, null],
 units: [
  {
   id: "db-u1", title: "Database architecture and data models", lessons: [
   {
    id: "db-l01", title: "Basics", pyq: 1,
    topics: [
     { id: "db-l01-t1", title: "Data and information" },
     { id: "db-l01-t2", title: "File systems vs DBMS" },
     { id: "db-l01-t3", title: "Abstraction" },
     { id: "db-l01-t4", title: "Independence" },
     { id: "db-l01-t5", title: "Schemas" },
     { id: "db-l01-t6", title: "OLTP and OLAP" },
     { id: "db-l01-t7", title: "DBA" },
     { id: "db-l01-t8", title: "Architecture" }
    ],
    clips: [{ id: "db-l01-0", start: 140, end: 1316 }],
    practice: { prompt: "Draw the three-schema architecture; explain logical and physical independence." }
   },
   {
    id: "db-l02", title: "ER Model", pyq: 2,
    topics: [
     { id: "db-l02-t1", title: "Entities" },
     { id: "db-l02-t2", title: "Attributes" },
     { id: "db-l02-t3", title: "Relationships" },
     { id: "db-l02-t4", title: "Cardinalities" },
     { id: "db-l02-t5", title: "Weak entities" },
     { id: "db-l02-t6", title: "ER-to-relational conversion" },
     { id: "db-l02-t7", title: "Specialization" },
     { id: "db-l02-t8", title: "Aggregation" }
    ],
    clips: [{ id: "db-l02-0", start: 1316, end: 3008 }],
    practice: { prompt: "Draw university and sales-order ER diagrams; convert one into relations." }
   }
  ]
  },
  {
   id: "db-u2", title: "Relational languages, design and query processing", lessons: [
   {
    id: "db-l03", title: "RDBMS & Functional Dependencies", pyq: 3,
    topics: [
     { id: "db-l03-t1", title: "Relational properties" },
     { id: "db-l03-t2", title: "Anomalies" },
     { id: "db-l03-t3", title: "Functional dependencies" },
     { id: "db-l03-t4", title: "Closure" },
     { id: "db-l03-t5", title: "Armstrong axioms" },
     { id: "db-l03-t6", title: "Minimal cover" },
     { id: "db-l03-t7", title: "Keys" }
    ],
    clips: [{ id: "db-l03-0", start: 3008, end: 5908 }],
    practice: { prompt: "Solve five attribute closures." }
   },
   {
    id: "db-l04", title: "Normalization", pyq: 4,
    topics: [
     { id: "db-l04-t1", title: "Normal forms" },
     { id: "db-l04-t2", title: "Multivalued dependencies" },
     { id: "db-l04-t3", title: "Lossless join" },
     { id: "db-l04-t4", title: "Dependency preservation" }
    ],
    clips: [{ id: "db-l04-0", start: 5908, end: 8372 }],
    practice: { prompt: "Normalize three relations and identify candidate keys. Prove a binary decomposition lossless; identify multivalued dependencies." }
   },
   {
    id: "db-l06", title: "Relational Algebra", pyq: 6,
    topics: [
     { id: "db-l06-t1", title: "Selection, projection, set operations, product and derived operators" }
    ],
    clips: [{ id: "db-l06-0", start: 10148, end: 11640 }],
    practice: { prompt: "Write ten expressions using STUDENT, COURSE and ENROLLMENT." }
   },
   {
    id: "db-l07", title: "SQL", pyq: 7,
    topics: [
     { id: "db-l07-t1", title: "DDL, queries, joins, aggregates, grouping, triggers and SQL variants" }
    ],
    clips: [{ id: "db-l07-0", start: 11640, end: 14874 }],
    practice: { prompt: "Create a STUDENT table; execute 15 basic statements; explain DELETE vs TRUNCATE vs DROP." }
   },
   {
    id: "db-l08", title: "Relational Calculus", pyq: 8,
    topics: [
     { id: "db-l08-t1", title: "Tuple and domain relational calculus" }
    ],
    clips: [{ id: "db-l08-0", start: 14874, end: 15748 }],
    practice: { prompt: "Write two calculus expressions." }
   }
  ]
  },
  {
   id: "db-u3", title: "Storage strategies", lessons: [
   {
    id: "db-l05", title: "Indexing", pyq: 5,
    topics: [
     { id: "db-l05-t1", title: "Primary, clustered and secondary indexing" },
     { id: "db-l05-t2", title: "B-trees" }
    ],
    clips: [{ id: "db-l05-0", start: 8372, end: 10148 }],
    practice: { prompt: "Trace insertion into a B-tree." }
   }
  ]
  },
  {
   id: "db-u4", title: "Transaction processing", lessons: [
   {
    id: "db-l09", title: "Transactions", pyq: 9,
    topics: [
     { id: "db-l09-t1", title: "ACID, schedules, serializability and recoverability" }
    ],
    clips: [{ id: "db-l09-0", start: 15748, end: 18062 }],
    practice: { prompt: "Build precedence graphs for five schedules and classify serializability." }
   },
   {
    id: "db-l10", title: "Recovery & Concurrency Control", pyq: 10,
    topics: [
     { id: "db-l10-t1", title: "Log recovery, shadow paging, timestamp ordering, locking and validation" }
    ],
    clips: [{ id: "db-l10-0", start: 18062, end: 20010 }],
    practice: { prompt: "Trace a 2PL schedule and a deadlock; compare concurrency approaches. Trace undo/redo." }
   }
  ]
  },
  {
   id: "db-u5", title: "Database security", lessons: []
  },
  {
   id: "db-u6", title: "Advanced topics", lessons: []
  }
 ]
});
