/* Which subjects have a guided course, and who may see it. One line per theory subject.
   status: published   students see it. The file must also have a <script> line in index.html.
           draft       stays in drafts/, which is never deployed. The owner previews it on localhost.
           archived    hidden. Everyone's saved progress is kept.
           coming-soon no course yet. The subject keeps its topic list or video chapters.
   Steps for adding a course: docs/COURSE_AUTHORING.md */
const COURSE_REGISTRY=[
 {subject:'DB',status:'draft',file:'drafts/courses/DB.js'},
 {subject:'CN',status:'published',file:'data/courses/CN.js'},
 {subject:'SE',status:'draft',file:'drafts/courses/SE.js'},
 {subject:'ML',status:'draft',file:'drafts/courses/ML.js'},
 {subject:'BS',status:'draft',file:'drafts/courses/BS.js'},
 {subject:'ERP',status:'draft',file:'drafts/courses/ERP.js'},
 {subject:'CO',status:'draft',file:'drafts/courses/CO.js'}
];
