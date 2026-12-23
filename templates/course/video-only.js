/* Smallest course: one video, one lesson per part. Copy to drafts/courses/<SUBJECT>.js and replace
   every example value. Times are in seconds. Format: docs/COURSE_SCHEMA.md */
defineCourse({
 schema: 1,
 id: "ml",
 subject: "ML",
 version: "0.1.0",
 title: "Example course",
 source: "Example educator",
 media: { "ml-lecture": { title: "Example lecture" } },
 video: "ml-lecture",
 units: [
  { id: "ml-u1", title: "Example unit", lessons: [
   { id: "ml-l01", title: "First part", clips: [{ id: "ml-l01-0", start: 0, end: 600 }] },
   { id: "ml-l02", title: "Second part", clips: [{ id: "ml-l02-0", start: 600, end: 1500 }] }
  ] }
 ]
});
