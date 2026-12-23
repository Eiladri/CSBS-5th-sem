/* Draft DBMS proof-of-concept course (owner preview only, NOT published to students).
   Built strictly from verified chapter timestamps in data/subjects/DB.js.
   Does not claim full MAKAUT syllabus coverage. */
(function (root) {
  const course = {
  "schemaVersion": 1,
  "courseId": "DB",
  "version": "0.1.0-draft",
  "title": "Database Management Systems",
  "shortTitle": "DBMS",
  "paperCode": "DB",
  "description": "Draft proof-of-concept built strictly from verified chapter timestamps in data/subjects/DB.js. Not a claim of full MAKAUT syllabus coverage and not published to students.",
  "accent": "#d7b5ff",
  "status": "draft",
  "completionMode": "video-only",
  "assetBase": "assets/study-materials/db/",
  "posterBase": "assets/videos/covers/",
  "syllabusNote": "Derived from existing KnowledgeGATE DBMS Semester One Shot chapter list (data/subjects/DB.js). Final chapter end time is unconfirmed and supplementary videos are not fabricated.",
  "sources": [
    {
      "id": "db-primary",
      "type": "video",
      "title": "KnowledgeGATE · DBMS Semester One Shot",
      "educator": "KnowledgeGATE",
      "url": "https://www.youtube.com/watch?v=YRnjGeQbsHQ",
      "assetId": "db-primary",
      "mode": "full-mp4"
    },
    {
      "id": "db-supp-1",
      "type": "external",
      "title": "KnowledgeGATE · Detailed playlist",
      "url": "https://www.youtube.com/playlist?list=PLmXKhU9FNesR1rSES7oLdJaNFgmuj0SYV"
    }
  ],
  "units": [
    {
      "id": "db-u01",
      "number": 1,
      "title": "Basics",
      "description": "Data and information; file systems vs DBMS; abstraction; independence; schemas; OLTP and OLAP; DBA; architecture",
      "order": 1
    },
    {
      "id": "db-u02",
      "number": 2,
      "title": "ER Model",
      "description": "Entities; attributes; relationships; cardinalities; weak entities; ER-to-relational conversion; specialization; aggregation",
      "order": 2
    },
    {
      "id": "db-u03",
      "number": 3,
      "title": "RDBMS & Functional Dependencies",
      "description": "Relational properties; anomalies; functional dependencies; closure; Armstrong axioms; minimal cover; keys",
      "order": 3
    },
    {
      "id": "db-u04",
      "number": 4,
      "title": "Normalization",
      "description": "Normal forms; multivalued dependencies; lossless join; dependency preservation",
      "order": 4
    },
    {
      "id": "db-u05",
      "number": 5,
      "title": "Indexing",
      "description": "Primary, clustered and secondary indexing; B-trees",
      "order": 5
    },
    {
      "id": "db-u06",
      "number": 6,
      "title": "Relational Algebra",
      "description": "Selection, projection, set operations, product and derived operators",
      "order": 6
    },
    {
      "id": "db-u07",
      "number": 7,
      "title": "SQL",
      "description": "DDL, queries, joins, aggregates, grouping, triggers and SQL variants",
      "order": 7
    },
    {
      "id": "db-u08",
      "number": 8,
      "title": "Relational Calculus",
      "description": "Tuple and domain relational calculus",
      "order": 8
    },
    {
      "id": "db-u09",
      "number": 9,
      "title": "Transactions",
      "description": "ACID, schedules, serializability and recoverability",
      "order": 9
    },
    {
      "id": "db-u10",
      "number": 10,
      "title": "Recovery & Concurrency Control",
      "description": "Log recovery, shadow paging, timestamp ordering, locking and validation",
      "order": 10
    }
  ],
  "resources": [],
  "lessons": [
    {
      "id": "db-l01",
      "unitId": "db-u01",
      "unit": 1,
      "order": 1,
      "title": "Basics",
      "objective": "Data and information; file systems vs DBMS; abstraction; independence; schemas; OLTP and OLAP; DBA; architecture",
      "estimatedMinutes": 20,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l01-1",
          "order": 1,
          "title": "Basics",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 140,
          "sourceEnd": 1316,
          "start": 140,
          "end": 1316,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l02",
      "unitId": "db-u02",
      "unit": 2,
      "order": 2,
      "title": "ER Model",
      "objective": "Entities; attributes; relationships; cardinalities; weak entities; ER-to-relational conversion; specialization; aggregation",
      "estimatedMinutes": 29,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l02-1",
          "order": 1,
          "title": "ER Model",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 1316,
          "sourceEnd": 3008,
          "start": 1316,
          "end": 3008,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l03",
      "unitId": "db-u03",
      "unit": 3,
      "order": 3,
      "title": "RDBMS & Functional Dependencies",
      "objective": "Relational properties; anomalies; functional dependencies; closure; Armstrong axioms; minimal cover; keys",
      "estimatedMinutes": 49,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l03-1",
          "order": 1,
          "title": "RDBMS & Functional Dependencies",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 3008,
          "sourceEnd": 5908,
          "start": 3008,
          "end": 5908,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l04",
      "unitId": "db-u04",
      "unit": 4,
      "order": 4,
      "title": "Normalization",
      "objective": "Normal forms; multivalued dependencies; lossless join; dependency preservation",
      "estimatedMinutes": 42,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l04-1",
          "order": 1,
          "title": "Normalization",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 5908,
          "sourceEnd": 8372,
          "start": 5908,
          "end": 8372,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l05",
      "unitId": "db-u05",
      "unit": 5,
      "order": 5,
      "title": "Indexing",
      "objective": "Primary, clustered and secondary indexing; B-trees",
      "estimatedMinutes": 30,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l05-1",
          "order": 1,
          "title": "Indexing",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 8372,
          "sourceEnd": 10148,
          "start": 8372,
          "end": 10148,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l06",
      "unitId": "db-u06",
      "unit": 6,
      "order": 6,
      "title": "Relational Algebra",
      "objective": "Selection, projection, set operations, product and derived operators",
      "estimatedMinutes": 25,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l06-1",
          "order": 1,
          "title": "Relational Algebra",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 10148,
          "sourceEnd": 11640,
          "start": 10148,
          "end": 11640,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l07",
      "unitId": "db-u07",
      "unit": 7,
      "order": 7,
      "title": "SQL",
      "objective": "DDL, queries, joins, aggregates, grouping, triggers and SQL variants",
      "estimatedMinutes": 54,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l07-1",
          "order": 1,
          "title": "SQL",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 11640,
          "sourceEnd": 14874,
          "start": 11640,
          "end": 14874,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l08",
      "unitId": "db-u08",
      "unit": 8,
      "order": 8,
      "title": "Relational Calculus",
      "objective": "Tuple and domain relational calculus",
      "estimatedMinutes": 15,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l08-1",
          "order": 1,
          "title": "Relational Calculus",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 14874,
          "sourceEnd": 15748,
          "start": 14874,
          "end": 15748,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l09",
      "unitId": "db-u09",
      "unit": 9,
      "order": 9,
      "title": "Transactions",
      "objective": "ACID, schedules, serializability and recoverability",
      "estimatedMinutes": 39,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l09-1",
          "order": 1,
          "title": "Transactions",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 15748,
          "sourceEnd": 18062,
          "start": 15748,
          "end": 18062,
          "required": true
        }
      ],
      "resources": []
    },
    {
      "id": "db-l10",
      "unitId": "db-u10",
      "unit": 10,
      "order": 10,
      "title": "Recovery & Concurrency Control",
      "objective": "Log recovery, shadow paging, timestamp ordering, locking and validation",
      "estimatedMinutes": null,
      "status": "draft",
      "completionMode": "video-only",
      "topics": [],
      "clips": [
        {
          "id": "db-l10-1",
          "order": 1,
          "title": "Recovery & Concurrency Control",
          "sourceId": "db-primary",
          "assetId": "db-primary",
          "mode": "full-mp4",
          "extracted": false,
          "sourceStart": 18062,
          "sourceEnd": null,
          "start": 18062,
          "end": null,
          "required": true
        }
      ],
      "resources": []
    }
  ]
};
  if (root.CourseRegistry) root.CourseRegistry.registerCourseData(course);
  if (typeof module !== "undefined" && module.exports) module.exports = course;
})(typeof globalThis !== "undefined" ? globalThis : this);
