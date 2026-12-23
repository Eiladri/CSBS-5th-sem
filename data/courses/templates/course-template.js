/* Mission 9+ Reusable Course Templates.
   Copy either COMPLETE_COURSE_TEMPLATE or VIDEO_ONLY_COURSE_TEMPLATE into
   data/courses/<subject>.js, replace placeholders with verified academic content,
   register the subject in data/courses/registry.js, and run:
     node scripts/course-manifest.cjs --validate data/courses/<subject>.js */

const COMPLETE_COURSE_TEMPLATE = {
  schemaVersion: 1,
  courseId: 'EXAMPLE',
  version: '1.0.0',
  title: 'Example Subject Title',
  shortTitle: 'EX',
  paperCode: 'PCC-EXAMPLE',
  description: 'Short factual description of the course and syllabus alignment status.',
  accent: '#94c0e8',
  status: 'draft', // 'draft' | 'published' | 'archived' | 'coming-soon'
  completionMode: 'quiz-and-practice',
  passThresholdRatio: 0.85,
  mockTargetRatio: 60 / 70,
  assetBase: 'assets/study-materials/example/',
  posterBase: 'assets/videos/covers/',
  localVideoPath: 'assets/videos/example.mp4',
  syllabusNote: 'Note official syllabus code, marking scheme, and any partial/missing lecture topics.',

  sources: [
    {
      id: 'ex-primary',
      type: 'video',
      title: 'Primary Lecture Title',
      educator: 'Educator Name',
      url: 'https://example.com/lecture',
      assetId: 'ex-full',
      mode: 'full-mp4' // 'full-mp4' | 'extracted-clip' | 'drive-stream' | 'local-dev' | 'direct-url' | 'hls'
    }
  ],

  units: [
    {
      id: 'ex-u01',
      number: 1,
      title: 'Unit 1 Title',
      description: 'Optional summary of unit objectives.',
      order: 1
    }
  ],

  resources: [
    {
      id: 'ex-notes',
      type: 'notes',
      title: 'Unit Notes PDF',
      path: 'assets/study-materials/example/notes.pdf'
    }
  ],

  lessons: [
    {
      id: 'ex-l01',
      unitId: 'ex-u01',
      order: 1,
      title: 'Lesson 1 Title',
      objective: 'Concise learning objective.',
      estimatedMinutes: 30,
      status: 'draft',
      completionMode: 'quiz-and-practice',
      topics: [
        {
          id: 'ex-t001',
          title: 'First Syllabus Topic',
          objective: 'What the student should explain or solve independently.',
          anchor: '00:02:00–00:22:00',
          rating: 'C', // 'C' core-covered | 'P' partial | 'M' missing in lecture
          required: true,
          refs: [],
          quiz: {
            q: 'Closed-book recall question?',
            options: ['Option A', 'Option B', 'Option C'],
            correct: 0,
            why: 'Short explanation of the correct answer.'
          }
        }
      ],
      clips: [
        {
          id: 'ex-l01-1',
          title: 'Core Concept Segment',
          sourceId: 'ex-primary',
          assetId: 'ex-full',
          sourceStart: 120,
          sourceEnd: 1320,
          start: 120, // For extracted clip: set extracted:true, start:0, end:1200
          end: 1320,
          thumbnail: 'assets/videos/covers/ex-l01-1.jpg',
          required: true
        }
      ],
      practice: 'Write or solve one exam-style prompt.',
      solution: 'Model answer or marking points.',
      resources: [],
      revision: [1, 3, 7]
    }
  ],

  practice: [],
  assessments: {
    unitTests: [],
    mocks: []
  }
};

const VIDEO_ONLY_COURSE_TEMPLATE = {
  schemaVersion: 1,
  courseId: 'VIDEO_EXAMPLE',
  version: '1.0.0',
  title: 'Video-Only Course Example',
  shortTitle: 'VID',
  description: 'Structured chapter-and-segment video course without notes, quizzes or mock exams.',
  accent: '#d7b5ff',
  status: 'draft',
  completionMode: 'video-only',
  posterBase: 'assets/videos/covers/',

  sources: [
    {
      id: 'vid-primary',
      type: 'video',
      title: 'Primary Video Lecture',
      educator: 'Educator Name',
      assetId: 'vid-l01-1',
      mode: 'extracted-clip'
    }
  ],

  units: [
    {
      id: 'vid-u01',
      number: 1,
      title: 'Chapter 1',
      description: '',
      order: 1
    }
  ],

  lessons: [
    {
      id: 'vid-l01',
      unitId: 'vid-u01',
      order: 1,
      title: 'Chapter 1 · Introduction',
      objective: 'Watch the verified chapter segment.',
      estimatedMinutes: 20,
      status: 'draft',
      completionMode: 'video-only',
      topics: [],
      clips: [
        {
          id: 'vid-l01-1',
          title: 'Introduction',
          sourceId: 'vid-primary',
          assetId: 'vid-l01-1',
          extracted: true,
          mode: 'extracted-clip',
          sourceStart: 140,
          sourceEnd: 1316,
          start: 0,
          end: 1176,
          thumbnail: 'assets/videos/covers/vid-l01-1.jpg',
          required: true
        }
      ],
      resources: []
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { COMPLETE_COURSE_TEMPLATE, VIDEO_ONLY_COURSE_TEMPLATE };
}
