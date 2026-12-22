# Mission 9+ CN Guided Course — December 22, 2026

This is an update of the recovered **December 15 Mission_9_Plus_Integrated_Study_Library.zip**, not a new site. The original dark theme, DBMS and other subject seed data, DSA, lab trackers, resource connectors and backup/restore remain in place. No admin panel or new storage key.

## Subject navigation

Open Subjects → Computer Networks. Overview shows the next lesson and chapter list. Chapters includes the five chapter PDFs and mastery tests. In a lesson, move between Learn, Practise and Recall. Written drafts save as you type. Confirm independent practice, submit a perfect recall check and select Mark complete to schedule reviews.

Practice opens the searchable question bank. Assessments includes chapter tests and timed mocks. Revision lists reviews and weak areas. Resources contains source files and syllabus mapping. Progress shows chapter results, practicals and logs. The other six theory subjects use the same sections with their existing materials and checklists.

## Start
Use the arrows beside Segment, Lesson or Chapter inside the player to move without leaving fullscreen. Lessons without video stay available in Chapters. Video navigation skips those lessons and leaves study completion unchanged.

Each video segment has its own bookmark in the existing browser progress data. Choose Resume to continue from that point. The clock on the button shows time within the segment. Restart segment returns to its beginning. Reaching the end clears that segment's position. Video playback does not mark lessons complete.

Place the full untrimmed lecture in assets/videos/cn.mp4 (H.264 video, AAC audio). Open the same index.html in the same browser profile and choose Play segment. The player uses the local file and lesson timestamps without a launcher or hosted player.

Progress saved on the optional localhost site is separate. To transfer it, back up both versions before restoring the desired backup in Settings. Restoring replaces the current records.

### Moving to a different installation
1. Back up your current Mission 9+ progress using Settings > Download backup.
2. Extract this ZIP. To avoid losing changes made after the December 15 saved version, keep your existing folder as a backup. Use the extracted `mission9` folder directly, or merge the CN-specific files with your newer checkout if it has changes not in the saved archive.
3. Open `index.html` in the same browser/profile and same location/origin as the old project when possible. If opening a different directory or using a different origin, use Settings > Restore with the backup JSON. No progress is pre-populated by QA.
4. Open Subjects > Computer Networks > Continue learning. Follow every lesson's textbook pages, timestamped video (when needed), written practice and closed-book recall.
5. Chapter assessments target 17/20; complete spaced revisions on days 1, 3 and 7; attempt three full 70-mark original mock exams. Descriptive answers are self-marked using marking guides; objective questions auto-score.
6. Target 65+/70, not a guarantee. Course covers all 50 grouped official requirements; 21 guided lessons, 50 automatic recall questions, 21 written lesson exercises, 15 additional numericals, 10 expected-question prompts, 18 related PYQ entries, 5 mastery tests and 3 timed mocks.

## Resources
The updated integrated 28-page textbook and 5 chapter extracts are primary. Original 84-page notes, full timestamped transcript, audit, and official syllabus pages 1–3 are bundled in assets/study-materials/cn. Related questions from authenticated 2023/2024 EC602/PCC-CS602 scans are paraphrased and linked; no exact PCC-CSBS501 PYQ has been authenticated. Original questions and expected topics are explicitly labelled. If the file is missing or unsupported, the original lecture link opens externally at the segment start time.

## Data
Storage remains `mission9.v1`. New CN data is nested under `subjects.CN.courseV2`, keeping legacy CN data and all other subjects unchanged. Previously checked KnowledgeGATE chapters aren't silently converted to new course mastery. Daily planner ticks are independent, so completing a guided lesson doesn't mark the full scheduled session done. Full backup preserves original and new progress. A backup from the old version is accepted. No cloud synchronization was introduced.

## Files changed/added
- index.html: includes new CN data, style, and UI scripts
- js/app.js, js/subjects.js, js/learning-path.js, js/study-library.js: minimal entry-point and CN routing integration
- js/cn-course.js and css/cn-course.css: new course UI/workflow
- data/cn-course.js, data/cn-mocks.js, data/cn-practice.js: full curriculum and assessments
- data/study-library/registry.js: new CN resource records only
- assets/study-materials/cn: integrated textbook/extracts, original notes, transcript, audit, official syllabus extract

## Verification
Node syntax checks and content consistency checks. Browser preview exercised the home link, first lesson quiz and completion gate, reload persistence, revision date schedule, related-question filter, mock timer/selection/submission/self-score, chapter mastery scoring, parent dashboard aggregation, and other-subject overview. Cleared isolated preview test data afterward. Video playback depends on YouTube and was not verified. Hosted source connection failed; no live deployment was completed. Use local files.
