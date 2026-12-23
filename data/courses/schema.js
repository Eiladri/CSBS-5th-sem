/* Mission 9+ Universal Course Schema v1.
   Shared between browser runtime and Node validation/tooling scripts. */
(function (root) {
  const COURSE_SCHEMA = {
    version: 1,
    statuses: ['draft', 'published', 'archived', 'coming-soon'],
    sourceTypes: ['video', 'audio', 'reading', 'external', 'hls'],
    mediaModes: ['full-mp4', 'extracted-clip', 'drive-stream', 'local-dev', 'direct-url', 'hls'],
    resourceTypes: ['textbook', 'notes', 'pdf', 'syllabus', 'paper', 'transcript', 'audit', 'link'],
    completionModes: ['quiz-and-practice', 'video-only', 'manual', 'reading-only'],
    ratingLabels: {
      C: 'Core-covered',
      P: 'Partial — supplement required',
      M: 'Missing — textbook required'
    },
    defaults: {
      schemaVersion: 1,
      status: 'draft',
      version: '1.0.0',
      completionMode: 'quiz-and-practice',
      passThresholdRatio: 0.85,
      mockTargetRatio: 60 / 70,
      revisionDays: [1, 3, 7],
      steps: ['learn', 'write', 'recall']
    },
    /**
     * Normalize clip timestamps without conflating source lecture reference
     * times with playback seek bounds.
     *
     * For full-length sources: playback start/end match sourceStart/sourceEnd.
     * For pre-extracted clips: playback start is 0 and end is clip duration,
     * while sourceStart/sourceEnd remain intact for academic reference.
     */
    normalizeClip(clip, fallback = {}) {
      const extracted = clip.mode === 'extracted-clip' || clip.extracted === true;
      const sourceStart = Number.isFinite(clip.sourceStart) ? clip.sourceStart
        : Number.isFinite(clip.start) ? clip.start : 0;
      const sourceEnd = Number.isFinite(clip.sourceEnd) ? clip.sourceEnd
        : Number.isFinite(clip.end) ? clip.end : null;
      const start = extracted
        ? (Number.isFinite(clip.start) ? clip.start : 0)
        : (Number.isFinite(clip.start) ? clip.start : sourceStart);
      const end = extracted
        ? (Number.isFinite(clip.end) ? clip.end
          : (sourceEnd !== null ? Math.max(0, sourceEnd - sourceStart) : null))
        : (Number.isFinite(clip.end) ? clip.end : sourceEnd);
      return {
        ...fallback,
        ...clip,
        extracted,
        sourceStart,
        sourceEnd,
        start,
        end,
        required: clip.required !== false
      };
    }
  };

  root.COURSE_SCHEMA = COURSE_SCHEMA;
  if (typeof module !== 'undefined' && module.exports) module.exports = COURSE_SCHEMA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
