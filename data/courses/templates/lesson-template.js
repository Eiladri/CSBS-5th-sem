/* Mission 9+ Granular Templates: Chapter, Lesson, Video Segment, Resource, Media Registry. */

const UNIT_TEMPLATE = {
  id: 'sub-u01',
  number: 1,
  title: 'Unit Title',
  description: '',
  order: 1
};

const LESSON_TEMPLATE = {
  id: 'sub-l01',
  unitId: 'sub-u01',
  order: 1,
  title: 'Lesson Title',
  objective: 'What the learner will understand after completing this lesson.',
  estimatedMinutes: 25,
  status: 'draft',
  completionMode: 'manual', // 'quiz-and-practice' | 'video-only' | 'manual' | 'reading-only'
  topics: [],
  clips: [],
  resources: [],
  practice: '',
  solution: '',
  revision: [1, 3, 7]
};

const FULL_VIDEO_SEGMENT_TEMPLATE = {
  id: 'sub-l01-1',
  title: 'Segment Title',
  sourceId: 'sub-primary',
  assetId: 'sub-full',
  mode: 'full-mp4',
  extracted: false,
  sourceStart: 120,
  sourceEnd: 960,
  start: 120,
  end: 960,
  thumbnail: 'assets/videos/covers/sub-l01-1.jpg',
  required: true
};

const EXTRACTED_CLIP_SEGMENT_TEMPLATE = {
  id: 'sub-l01-1',
  title: 'Segment Title',
  sourceId: 'sub-primary',
  assetId: 'sub-l01-1',
  mode: 'extracted-clip',
  extracted: true,
  sourceStart: 120,
  sourceEnd: 960,
  start: 0,
  end: 840,
  thumbnail: 'assets/videos/covers/sub-l01-1.jpg',
  required: true
};

const RESOURCE_TEMPLATE = {
  id: 'sub-notes-u01',
  type: 'pdf', // 'textbook' | 'notes' | 'pdf' | 'syllabus' | 'paper' | 'transcript' | 'audit' | 'link'
  title: 'Unit 1 Notes',
  path: 'assets/study-materials/sub/unit-01.pdf',
  page: 1,
  url: ''
};

// Never commit real private Google Drive file IDs inside public client JS files.
// Store real mappings in Supabase `mission9_media_assets` or Vercel env vars.
const MEDIA_REGISTRY_TEMPLATE = {
  asset_id: 'sub-l01-1',
  course_id: 'SUB',
  lesson_id: 'sub-l01',
  provider: 'gdrive', // 'gdrive' | 'local' | 'direct'
  provider_file_id: 'REPLACE_WITH_GOOGLE_DRIVE_FILE_ID',
  mime_type: 'video/mp4',
  file_size: null,
  duration_seconds: 840,
  status: 'draft', // 'draft' | 'published' | 'archived'
  access_policy: 'members' // 'members' | 'owner'
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    UNIT_TEMPLATE,
    LESSON_TEMPLATE,
    FULL_VIDEO_SEGMENT_TEMPLATE,
    EXTRACTED_CLIP_SEGMENT_TEMPLATE,
    RESOURCE_TEMPLATE,
    MEDIA_REGISTRY_TEMPLATE
  };
}
