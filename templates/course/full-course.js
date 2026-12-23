/* Every kind of record a course can have. Copy to drafts/courses/<SUBJECT>.js, replace every example
   value, and delete the parts you do not need: the site leaves out any section without data.
   Everything here is invented. Format: docs/COURSE_SCHEMA.md */
defineCourse({
 schema: 1,
 id: "ml",
 subject: "ML",
 version: "0.1.0",
 title: "Example course",
 code: "EXAMPLE-101",
 target: "65+/70",
 source: "Example educator · guided course",
 educators: [{ id: "one", name: "Example educator" }, { id: "two", name: "Second educator" }],
 sources: [
  { id: "full", kind: "youtube", ref: "AAAAAAAAAAA", educator: "one", title: "Example lecture" },
  { id: "extra", kind: "upload", educator: "two", title: "Example extra clip" }
 ],
 // Names only. The Drive file ID goes in MEDIA_REGISTRY_JSON on the server, never here.
 media: {
  "ml-lecture": { title: "Example lecture", source: "full", local: "ml.mp4", duration: 3600 },
  "ml-extra": { title: "Example extra clip", source: "extra", duration: 300 }
 },
 video: "ml-lecture",
 resources: {
  // RESOURCE: a file in assets/, or an https:// address.
  book: { title: "Example textbook", label: "Textbook", url: "https://example.com/book.pdf", pages: 40 }
 },
 library: { note: "Where the material comes from.", links: [{ to: "book", page: 1 }] },
 revisionSheet: { to: "book", page: 38, label: "Open revision sheet", note: "Read pages 38 to 40 before the exam." },
 // The official list. An empty lessons list shows students a gap instead of hiding it.
 syllabus: { source: "Example syllabus", items: [
  { unit: 1, title: "Taught topic", lessons: ["ml-l01"] },
  { unit: 1, title: "Topic this course does not teach", lessons: [] }
 ] },
 units: [
  // CHAPTER
  { id: "ml-u1", title: "Example unit", resources: [{ to: "book", page: 2, label: "Chapter notes" }], lessons: [
   // LESSON with everything
   { id: "ml-l01", title: "Example lesson", resources: [{ to: "book", page: 2 }],
    topics: [{ id: "ml-l01-t1", title: "Example topic", objective: "Explain it with a diagram.", clips: ["ml-l01-0"],
     quiz: { q: "Example question?", options: ["Wrong", "Right"], correct: 1, why: "Why the right answer is right." } }],
    clips: [
     // SEGMENT inside the full lecture
     { id: "ml-l01-0", start: 120, end: 720 },
     // SEGMENT cut out into its own file: playback starts at 0, sourceStart is its place in the original
     { id: "ml-l01-1", asset: "ml-extra", start: 0, end: 300, sourceStart: 900, sourceEnd: 1200 }
    ],
    practice: { prompt: "Example exam question.", solution: "Example model answer." } },
   // LESSON without video
   { id: "ml-l02", title: "Reading-only lesson", notice: "The video does not teach this. Read page 5.", resources: [{ to: "book", page: 5 }] }
  ],
  test: { id: "test-1", title: "Example unit mastery test", minutes: 20, pass: 8, questions: [
   { q: "Example question one.", a: "Marking guide.", marks: 5 }, { q: "Example question two.", a: "Marking guide.", marks: 5 }
  ] } }
 ],
 // kind "related" means a real past question and needs source, year and ref. Your own are "Expected" or "Numerical".
 questions: [{ id: "ml-q-1", unit: 1, kind: "Expected", marks: 5, q: "Example question.", a: "Example answer guide." }],
 mocks: [{ id: "ml-mock-1", title: "Example mock", minutes: 180, pass: 5, groups: [
  { title: "Group A", choose: 1, marks: 10, questions: [{ id: "a1", q: "Example.", a: "Guide." }, { id: "a2", q: "Example.", a: "Guide." }] }
 ] }]
});
