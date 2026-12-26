/* Universal CSV Course Importer for Creator Console.
   Reuses the existing course engine (registry.js), media abstraction (media.js),
   Course Studio draft helpers (console.js), and Supabase RPC publishing pipeline
   (curriculum_save_draft -> Course Studio -> curriculum_publish).
   No database migrations, duplicate engines, or separate publishing paths are used. */
(function (root) {
  'use strict';

  const CSV_COLUMNS = [
    'lesson_number',
    'lesson_title',
    'learning_objective',
    'video_url',
    'start_time',
    'end_time'
  ];

  const CSV_STATUS_LABELS = {
    new_lesson: 'New lesson',
    lesson_updated: 'Existing lesson updated',
    new_clip: 'New video clip',
    duplicate_clip: 'Duplicate clip',
    invalid: 'Invalid row',
    unchanged: 'Unchanged'
  };

  const CSV_TEMPLATE = [
    CSV_COLUMNS.join(','),
    '1.1,Fundamentals of Learning,"Understand learning, experience, and performance components.",https://youtu.be/2oGsCHlfBUg,00:01:43,00:11:36',
    '1.2,Learning Paradigms,"Differentiate supervised, unsupervised, and reinforcement learning.",https://youtu.be/2oGsCHlfBUg,00:11:36,00:18:41',
    '1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://youtu.be/2oGsCHlfBUg,01:42:53,01:51:05',
    '1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://youtu.be/2oGsCHlfBUg,03:14:20,03:19:38'
  ].join('\n') + '\n';

  const LESSON_NUM_RE = /^(\d+)\.(\d+)$/;
  const STRICT_TIME_RE = /^(\d+):([0-5]\d):([0-5]\d)$/;
  const SAFE_ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const SECRET_HINT_RE = /(access_token|client_secret|service_account|private_key|signature=|x-goog-signature|authorization=|bearer\s+)/i;

  function _resolveGlobal(name, deps) {
    if (deps && Object.prototype.hasOwnProperty.call(deps, name) && deps[name] !== undefined) {
      return deps[name];
    }
    try {
      switch (name) {
        case 'account': return typeof account !== 'undefined' ? account : root.account;
        case 'THEORY': return typeof THEORY !== 'undefined' ? THEORY : root.THEORY;
        case 'S': return typeof S !== 'undefined' ? S : root.S;
        case 'courseView': return typeof courseView !== 'undefined' ? courseView : root.courseView;
        case 'loadedCourses': return typeof loadedCourses !== 'undefined' ? loadedCourses : root.loadedCourses;
        case 'esc': return typeof esc !== 'undefined' ? esc : root.esc;
        case 'ask': return typeof ask !== 'undefined' ? ask : root.ask;
        case 'extractYouTubeId': return typeof extractYouTubeId !== 'undefined' ? extractYouTubeId : root.extractYouTubeId;
        default: return root[name];
      }
    } catch {
      return root[name];
    }
  }

  function _esc(v, deps) {
    const fn = _resolveGlobal('esc', deps);
    if (typeof fn === 'function') return fn(v);
    return String(v ?? '').replace(/[&<>"']/g, ch => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
  }

  function _extractYtId(input, deps) {
    const fn = _resolveGlobal('extractYouTubeId', deps);
    if (typeof fn === 'function') return fn(input);
    if (!input || typeof input !== 'string') return null;
    const trimmed = input.trim();
    if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
    try {
      const u = new URL(trimmed.startsWith('http') ? trimmed : 'https://' + trimmed);
      const host = u.hostname.replace(/^www\./, '').toLowerCase();
      if (host === 'youtu.be') {
        const id = u.pathname.split('/').filter(Boolean)[0];
        return id && /^[\w-]{11}$/.test(id) ? id : null;
      }
      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
        if (u.pathname === '/watch') {
          const v = u.searchParams.get('v');
          return v && /^[\w-]{11}$/.test(v) ? v : null;
        }
        const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:[/?#]|$)/);
        if (m) return m[1];
      }
    } catch {}
    return null;
  }

  function formatSecondsClock(totalSeconds) {
    if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '00:00:00';
    const sec = Math.round(totalSeconds);
    const h = Math.floor(sec / 3600);
    const m = Math.floor(sec / 60) % 60;
    const s = sec % 60;
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function parseStrictTimestamp(raw) {
    if (raw === null || raw === undefined) return { ok: false, error: 'Missing timestamp' };
    const s = String(raw).trim();
    if (!s) return { ok: false, error: 'Missing timestamp' };
    if (s.startsWith('-')) return { ok: false, error: 'Timestamp cannot be negative' };
    const m = s.match(STRICT_TIME_RE);
    if (!m) return { ok: false, error: `Invalid timestamp "${s}" (expected HH:MM:SS)` };
    const hours = Number(m[1]);
    const minutes = Number(m[2]);
    const seconds = Number(m[3]);
    if (!Number.isInteger(hours) || hours < 0 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
      return { ok: false, error: `Invalid timestamp "${s}"` };
    }
    return { ok: true, seconds: hours * 3600 + minutes * 60 + seconds, formatted: formatSecondsClock(hours * 3600 + minutes * 60 + seconds) };
  }

  function parseLessonNumber(raw) {
    const s = String(raw ?? '').trim();
    if (!s) return { ok: false, error: 'Missing lesson number' };
    const m = s.match(LESSON_NUM_RE);
    if (!m) return { ok: false, error: `Invalid lesson number "${s}"` };
    const chapter = Number(m[1]);
    const lesson = Number(m[2]);
    if (!Number.isInteger(chapter) || chapter < 1 || !Number.isInteger(lesson) || lesson < 1) {
      return { ok: false, error: `Invalid lesson number "${s}"` };
    }
    // Preserve exact string key (e.g. "1.1" and "1.10" stay distinct; never cast to float).
    return { ok: true, raw: `${m[1]}.${m[2]}`, chapter, lesson, key: `${chapter}.${lesson}` };
  }

  function stripLessonPrefix(title, lessonKey) {
    const t = String(title ?? '').trim();
    if (!t) return '';
    const escKey = lessonKey.replace('.', '\\.');
    const re = new RegExp(`^${escKey}(?:\\s*[—–\\-:]\\s*|\\s+)`);
    return t.replace(re, '').trim() || t;
  }

  function extractTitleLessonKey(title) {
    const m = String(title ?? '').trim().match(/^(\d+)\.(\d+)(?:\s|—|–|-|:|$)/);
    if (!m) return null;
    return `${Number(m[1])}.${Number(m[2])}`;
  }

  function makeYoutubeAssetSlug(courseId, ytId) {
    const base = String(courseId || 'course').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'course';
    const slug = String(ytId || 'video').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'video';
    return `${base}-yt-${slug}`;
  }

  function normalizeCsvVideoSource(rawUrl, course) {
    const url = String(rawUrl ?? '').trim();
    if (!url) return { ok: false, error: 'Missing video URL' };
    if (SECRET_HINT_RE.test(url)) {
      return { ok: false, error: 'Video URL must not contain credentials, tokens, or signed URL parameters' };
    }

    const subject = course?.subject || '';
    const media = course?.media || {};
    const sources = Array.isArray(course?.sources) ? course.sources : [];

    // Explicit private logical asset reference (e.g. "private:cn-lecture" or "cn-lecture")
    const privRef = url.startsWith('private:') ? url.slice('private:'.length).trim() : url;
    if (privRef && Object.prototype.hasOwnProperty.call(media, privRef)) {
      const m = media[privRef];
      const src = m?.source ? sources.find(s => s.id === m.source) : null;
      if (m?.provider === 'youtube' || m?.youtubeId) {
        const ytId = _extractYtId(m.youtubeId || m.ref || src?.ref || src?.url);
        if (ytId) {
          return {
            ok: true,
            provider: 'youtube',
            videoId: ytId,
            assetId: privRef,
            normalizedUrl: `https://www.youtube.com/watch?v=${ytId}`,
            identity: `youtube:${ytId}`,
            isPrivate: false
          };
        }
      }
      return {
        ok: true,
        provider: 'private-stream',
        videoId: privRef,
        assetId: privRef,
        normalizedUrl: `private:${privRef}`,
        identity: `private:${privRef}`,
        isPrivate: true
      };
    }

    // Standard YouTube URL normalization
    const ytId = _extractYtId(url);
    if (ytId) {
      // If CN already maps this YouTube video to its private-stream logical asset, reuse that
      // asset safely so we never break CN's existing private-stream delivery workflow.
      if (subject === 'CN') {
        const matchedSource = sources.find(s => s && s.kind === 'youtube' && _extractYtId(s.ref || s.url) === ytId);
        const matchedAssetId = matchedSource && Object.keys(media).find(id => media[id]?.source === matchedSource.id);
        if (matchedAssetId) {
          return {
            ok: true,
            provider: 'private-stream',
            videoId: matchedAssetId,
            assetId: matchedAssetId,
            normalizedUrl: `private:${matchedAssetId}`,
            identity: `private:${matchedAssetId}`,
            isPrivate: true,
            warning: `Matched YouTube reference to existing CN private video asset "${matchedAssetId}".`
          };
        }
      }
      const assetId = makeYoutubeAssetSlug(course?.id || subject, ytId);
      return {
        ok: true,
        provider: 'youtube',
        videoId: ytId,
        assetId,
        normalizedUrl: `https://www.youtube.com/watch?v=${ytId}`,
        identity: `youtube:${ytId}`,
        isPrivate: false
      };
    }

    if (subject === 'CN' && url.startsWith('private:')) {
      return { ok: false, error: `Unknown CN private video asset "${privRef}" (not registered in course media)` };
    }

    return { ok: false, error: `Unsupported video URL "${url}" (expected a YouTube URL or authorized course asset ID)` };
  }

  /* RFC 4180 compliant CSV tokenizer supporting UTF-8 BOM, CRLF/LF/CR,
     quoted fields, escaped double-quotes (""), and embedded commas/newlines. */
  function parseCsvRecords(text) {
    let src = String(text ?? '');
    if (src.charCodeAt(0) === 0xFEFF) src = src.slice(1); // Strip UTF-8 BOM

    const records = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    let rowStartLine = 1;
    let line = 1;
    let i = 0;

    while (i < src.length) {
      const ch = src[i];
      if (inQuotes) {
        if (ch === '"') {
          if (src[i + 1] === '"') {
            field += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i++;
          continue;
        }
        if (ch === '\r') {
          if (src[i + 1] === '\n') i++;
          field += '\n';
          line++;
          i++;
          continue;
        }
        if (ch === '\n') {
          field += '\n';
          line++;
          i++;
          continue;
        }
        field += ch;
        i++;
        continue;
      }

      if (ch === '"') {
        if (field.length === 0) {
          inQuotes = true;
          i++;
          continue;
        }
        field += ch;
        i++;
        continue;
      }
      if (ch === ',') {
        row.push(field);
        field = '';
        i++;
        continue;
      }
      if (ch === '\r' || ch === '\n') {
        if (ch === '\r' && src[i + 1] === '\n') i++;
        row.push(field);
        records.push({ line: rowStartLine, fields: row });
        row = [];
        field = '';
        line++;
        rowStartLine = line;
        i++;
        continue;
      }
      field += ch;
      i++;
    }

    if (inQuotes) {
      return { ok: false, error: `Unterminated quoted field starting near line ${rowStartLine}.`, records: [] };
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      records.push({ line: rowStartLine, fields: row });
    }
    return { ok: true, records };
  }

  function parseCsvText(csvText) {
    if (typeof csvText !== 'string' || !csvText.trim()) {
      return { ok: false, errors: [{ row: 0, field: 'file', message: 'CSV file is empty.' }], headers: [], rows: [] };
    }

    const parsed = parseCsvRecords(csvText);
    if (!parsed.ok) {
      return { ok: false, errors: [{ row: 0, field: 'file', message: parsed.error }], headers: [], rows: [] };
    }

    const nonEmpty = parsed.records.filter(r => r.fields.some(f => String(f ?? '').trim() !== ''));
    if (!nonEmpty.length) {
      return { ok: false, errors: [{ row: 0, field: 'file', message: 'CSV file contains no header or data rows.' }], headers: [], rows: [] };
    }

    const headerRec = nonEmpty[0];
    const headers = headerRec.fields.map(h => String(h ?? '').trim().toLowerCase());
    const colIndex = {};
    headers.forEach((h, idx) => {
      if (h && !(h in colIndex)) colIndex[h] = idx;
    });

    const missing = CSV_COLUMNS.filter(col => !(col in colIndex));
    if (missing.length) {
      return {
        ok: false,
        errors: [{
          row: headerRec.line,
          field: 'header',
          message: `Missing required CSV column(s): ${missing.join(', ')}. Expected: ${CSV_COLUMNS.join(', ')}.`
        }],
        headers,
        rows: []
      };
    }

    const rows = [];
    for (let idx = 1; idx < nonEmpty.length; idx++) {
      const rec = nonEmpty[idx];
      const get = col => {
        const i = colIndex[col];
        return i !== undefined && i < rec.fields.length ? String(rec.fields[i] ?? '').trim() : '';
      };
      rows.push({
        rowNumber: rec.line,
        lesson_number: get('lesson_number'),
        lesson_title: get('lesson_title'),
        learning_objective: get('learning_objective'),
        video_url: get('video_url'),
        start_time: get('start_time'),
        end_time: get('end_time')
      });
    }

    if (!rows.length) {
      return {
        ok: false,
        errors: [{ row: headerRec.line, field: 'file', message: 'CSV file has a header row but no lesson rows.' }],
        headers,
        rows: []
      };
    }

    return { ok: true, errors: [], headers, rows };
  }

  function findExistingLessonInUnit(unit, parsedNum) {
    const lessons = Array.isArray(unit?.lessons) ? unit.lessons : [];
    // 1. Exact prefix match on lesson title (e.g., "1.1 ...", "1.10 ...")
    const byPrefix = lessons.find(l => extractTitleLessonKey(l?.title) === parsedNum.key);
    if (byPrefix) return byPrefix;
    // 2. Fallback for subjects whose lesson titles don't carry dotted prefixes (e.g., CN)
    const hasPrefixes = lessons.some(l => extractTitleLessonKey(l?.title) !== null);
    if (!hasPrefixes && parsedNum.lesson >= 1 && parsedNum.lesson <= lessons.length) {
      return lessons[parsedNum.lesson - 1];
    }
    return null;
  }

  function resolveExistingClipIdentity(course, clip) {
    const assetId = clip?.asset || course?.video || '';
    const media = course?.media?.[assetId];
    if (!media) return assetId ? `asset:${assetId}` : '';
    if (media.provider === 'youtube' || media.youtubeId) {
      const src = media.source && Array.isArray(course?.sources)
        ? course.sources.find(s => s.id === media.source)
        : null;
      const ytId = _extractYtId(media.youtubeId || media.ref || src?.ref || src?.url);
      if (ytId) return `youtube:${ytId}`;
    }
    return `private:${assetId}`;
  }

  function clipFingerprint(lessonIdentity, videoIdentity, startSec, endSec) {
    return `${lessonIdentity}|${videoIdentity}|${Math.round(startSec)}|${Math.round(endSec)}`;
  }

  function nextStableLessonId(course, reservedSet) {
    const prefix = (String(course?.id || course?.subject || 'course').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'course') + '-l';
    const taken = new Set([...(reservedSet || [])]);
    for (const u of course?.units || []) {
      for (const l of u?.lessons || []) {
        if (l?.id) taken.add(l.id);
      }
    }
    let max = 0;
    for (const id of taken) {
      const s = String(id);
      if (!s.startsWith(prefix)) continue;
      const rest = s.slice(prefix.length);
      if (/^\d+$/.test(rest)) max = Math.max(max, Number(rest));
    }
    let candidate = '';
    do {
      max++;
      candidate = prefix + String(max).padStart(2, '0');
    } while (taken.has(candidate));
    return candidate;
  }

  function nextStableClipId(lessonId, usedSet) {
    let idx = 0;
    let candidate = '';
    do {
      candidate = `${lessonId}-${idx}`;
      idx++;
    } while (usedSet.has(candidate));
    usedSet.add(candidate);
    return candidate;
  }

  function buildCsvImportPlan(course, csvText, options = {}) {
    const replaceClips = !!options.replaceClips;
    const subject = course?.subject || '';
    const subjectTitle = course?.title || subject;
    const units = Array.isArray(course?.units) ? course.units : [];
    const mediaDurations = options.mediaDurations || {};

    const emptySummary = {
      totalRows: 0,
      uniqueLessons: 0,
      chaptersAffected: 0,
      newLessons: 0,
      existingLessonsAffected: 0,
      totalClips: 0,
      newClips: 0,
      duplicateClips: 0,
      unchangedClips: 0,
      invalidRows: 0,
      totalDurationSec: 0,
      totalDurationLabel: '00:00:00'
    };

    if (!course || !units.length) {
      return {
        valid: false,
        subject,
        subjectTitle,
        replaceClips,
        errors: [{ row: 0, field: 'subject', message: 'No valid curriculum is loaded for the selected subject.' }],
        warnings: [],
        rows: [],
        lessons: [],
        summary: emptySummary
      };
    }

    const parsed = parseCsvText(csvText);
    if (!parsed.ok) {
      return {
        valid: false,
        subject,
        subjectTitle,
        replaceClips,
        errors: parsed.errors,
        warnings: [],
        rows: [],
        lessons: [],
        summary: emptySummary
      };
    }

    const errors = [];
    const warnings = [];
    const plannedRows = [];
    const lessonGroups = new Map();
    const seenCsvClipKeys = new Map(); // fingerprint -> first rowNumber

    for (const rawRow of parsed.rows) {
      const rowErrors = [];
      const rowWarnings = [];
      const rNum = rawRow.rowNumber;

      // 1. Validate lesson_number (strictly as string)
      const numRes = parseLessonNumber(rawRow.lesson_number);
      let unit = null;
      let existingLesson = null;
      if (!numRes.ok) {
        rowErrors.push({ row: rNum, field: 'lesson_number', message: `Row ${rNum}: ${numRes.error}.` });
      } else {
        unit = units[numRes.chapter - 1] || null;
        if (!unit) {
          rowErrors.push({
            row: rNum,
            field: 'lesson_number',
            message: `Row ${rNum}: Chapter ${numRes.chapter} does not exist in ${subjectTitle} (available: 1–${units.length}).`
          });
        } else {
          existingLesson = findExistingLessonInUnit(unit, numRes);
        }
      }

      // 2. Validate lesson_title
      const rawTitle = rawRow.lesson_title.trim();
      if (!rawTitle) {
        rowErrors.push({ row: rNum, field: 'lesson_title', message: `Row ${rNum}: Missing lesson title.` });
      }

      // 3. Validate learning_objective (non-blocking warning if blank)
      const rawObjective = rawRow.learning_objective.trim();
      if (!rawObjective) {
        rowWarnings.push({ row: rNum, message: `Row ${rNum}: Learning objective is empty.` });
      }

      // 4. Validate video_url
      const vidRes = normalizeCsvVideoSource(rawRow.video_url, course);
      if (!vidRes.ok) {
        rowErrors.push({ row: rNum, field: 'video_url', message: `Row ${rNum}: ${vidRes.error}.` });
      } else if (vidRes.warning) {
        rowWarnings.push({ row: rNum, message: `Row ${rNum}: ${vidRes.warning}` });
      }

      // 5. Validate start_time and end_time
      const stRes = parseStrictTimestamp(rawRow.start_time);
      const enRes = parseStrictTimestamp(rawRow.end_time);
      if (!stRes.ok) {
        rowErrors.push({ row: rNum, field: 'start_time', message: `Row ${rNum}: Start time error — ${stRes.error}.` });
      }
      if (!enRes.ok) {
        rowErrors.push({ row: rNum, field: 'end_time', message: `Row ${rNum}: End time error — ${enRes.error}.` });
      }
      if (stRes.ok && enRes.ok && enRes.seconds <= stRes.seconds) {
        rowErrors.push({
          row: rNum,
          field: 'end_time',
          message: `Row ${rNum}: End timestamp must be greater than start timestamp.`
        });
      }

      // Optional duration check only when real metadata is provided
      if (vidRes.ok && enRes.ok) {
        const knownDur = mediaDurations[vidRes.videoId] ?? mediaDurations[vidRes.assetId];
        if (Number.isFinite(knownDur) && knownDur > 0 && enRes.seconds > knownDur) {
          rowErrors.push({
            row: rNum,
            field: 'end_time',
            message: `Row ${rNum}: End timestamp (${enRes.formatted}) exceeds video duration (${formatSecondsClock(knownDur)}).`
          });
        }
      }

      const durationSec = stRes.ok && enRes.ok && enRes.seconds > stRes.seconds
        ? enRes.seconds - stRes.seconds
        : 0;

      const entry = {
        ...rawRow,
        lessonKey: numRes.ok ? numRes.key : '',
        chapterNumber: numRes.ok ? numRes.chapter : null,
        lessonSeq: numRes.ok ? numRes.lesson : null,
        chapterTitle: unit?.title || '',
        existingLessonId: existingLesson?.id || null,
        normalizedTitle: numRes.ok ? stripLessonPrefix(rawTitle, numRes.key) : rawTitle,
        displayTitle: numRes.ok && unit
          ? (existingLesson && !extractTitleLessonKey(existingLesson.title)
              ? stripLessonPrefix(rawTitle, numRes.key)
              : `${numRes.key} ${stripLessonPrefix(rawTitle, numRes.key)}`)
          : rawTitle,
        provider: vidRes.ok ? vidRes.provider : '',
        videoId: vidRes.ok ? vidRes.videoId : '',
        assetId: vidRes.ok ? vidRes.assetId : '',
        videoIdentity: vidRes.ok ? vidRes.identity : '',
        normalizedUrl: vidRes.ok ? vidRes.normalizedUrl : '',
        startSec: stRes.ok ? stRes.seconds : null,
        endSec: enRes.ok ? enRes.seconds : null,
        durationSec,
        durationLabel: durationSec > 0 ? formatSecondsClock(durationSec) : '—',
        status: rowErrors.length ? 'invalid' : 'new_clip',
        statusLabel: rowErrors.length ? CSV_STATUS_LABELS.invalid : CSV_STATUS_LABELS.new_clip,
        errors: rowErrors,
        warnings: rowWarnings
      };

      errors.push(...rowErrors);
      warnings.push(...rowWarnings);
      plannedRows.push(entry);

      if (!numRes.ok || !unit) continue;

      let group = lessonGroups.get(numRes.key);
      if (!group) {
        const existingClips = existingLesson?.clips || [];
        const existingFps = new Set(
          existingClips.map(c => clipFingerprint(
            numRes.key,
            resolveExistingClipIdentity(course, c),
            c.start,
            c.end
          ))
        );
        const existingTitle = existingLesson?.title || '';
        const existingObjective = String(existingLesson?.topics?.[0]?.objective || '').trim();
        group = {
          lessonNumber: numRes.key,
          chapterNumber: numRes.chapter,
          lessonSeq: numRes.lesson,
          chapterTitle: unit.title,
          unitId: unit.id || `${String(course.id || subject).toLowerCase()}-u${numRes.chapter}`,
          existingLessonId: existingLesson?.id || null,
          existingTitle,
          existingObjective,
          existingClipsCount: existingClips.length,
          existingFingerprints: existingFps,
          title: entry.displayTitle,
          rawTitle: entry.normalizedTitle,
          objective: rawObjective,
          titleChanged: !!existingLesson && existingTitle.trim() !== entry.displayTitle.trim(),
          objectiveChanged: !!existingLesson && existingObjective !== rawObjective,
          rows: [],
          clips: [],
          status: existingLesson ? 'unchanged' : 'new_lesson',
          hasConflict: false
        };
        lessonGroups.set(numRes.key, group);
      } else {
        // Detect conflicting metadata across rows sharing the same lesson number
        if (rawTitle && entry.normalizedTitle && group.rawTitle && entry.normalizedTitle !== group.rawTitle) {
          const msg = `Row ${rNum}: Conflicting lesson title for lesson ${numRes.key} ("${rawTitle}" vs "${group.rawTitle}").`;
          errors.push({ row: rNum, field: 'lesson_title', message: msg });
          entry.errors.push({ row: rNum, field: 'lesson_title', message: msg });
          entry.status = 'invalid';
          entry.statusLabel = CSV_STATUS_LABELS.invalid;
          group.hasConflict = true;
        }
        if (rawObjective !== group.objective) {
          const msg = `Row ${rNum}: Conflicting learning objective for lesson ${numRes.key}.`;
          errors.push({ row: rNum, field: 'learning_objective', message: msg });
          entry.errors.push({ row: rNum, field: 'learning_objective', message: msg });
          entry.status = 'invalid';
          entry.statusLabel = CSV_STATUS_LABELS.invalid;
          group.hasConflict = true;
        }
      }

      group.rows.push(entry);

      if (entry.errors.length) continue;

      const fp = clipFingerprint(numRes.key, entry.videoIdentity, entry.startSec, entry.endSec);
      const isDuplicateInCsv = seenCsvClipKeys.has(fp);
      const isExistingClip = group.existingFingerprints.has(fp);

      if (isDuplicateInCsv) {
        const firstRow = seenCsvClipKeys.get(fp);
        entry.status = 'duplicate_clip';
        entry.statusLabel = CSV_STATUS_LABELS.duplicate_clip;
        warnings.push({
          row: rNum,
          message: `Row ${rNum}: Duplicate video clip for lesson ${numRes.key} (same video and timestamps as row ${firstRow}). It will be skipped.`
        });
      } else {
        seenCsvClipKeys.set(fp, rNum);
        if (group.existingLessonId) {
          if (isExistingClip && !replaceClips) {
            entry.status = 'unchanged';
            entry.statusLabel = CSV_STATUS_LABELS.unchanged;
          } else if (isExistingClip && replaceClips) {
            entry.status = 'unchanged';
            entry.statusLabel = CSV_STATUS_LABELS.unchanged;
          } else {
            entry.status = 'new_clip';
            entry.statusLabel = CSV_STATUS_LABELS.new_clip;
          }
        } else {
          entry.status = 'new_lesson';
          entry.statusLabel = CSV_STATUS_LABELS.new_lesson;
        }
        group.clips.push({
          rowNumber: rNum,
          clipIndex: group.clips.length + 1,
          title: group.clips.length === 0 && !isExistingClip ? entry.normalizedTitle : `${entry.normalizedTitle} (Part ${group.clips.length + 1})`,
          provider: entry.provider,
          videoId: entry.videoId,
          assetId: entry.assetId,
          videoIdentity: entry.videoIdentity,
          normalizedUrl: entry.normalizedUrl,
          startSec: entry.startSec,
          endSec: entry.endSec,
          startLabel: formatSecondsClock(entry.startSec),
          endLabel: formatSecondsClock(entry.endSec),
          durationSec: entry.durationSec,
          durationLabel: entry.durationLabel,
          fingerprint: fp,
          existingMatch: isExistingClip
        });
      }
    }

    // Refine lesson-level status and rename single-clip part labels cleanly
    const chaptersAffected = new Set();
    let newLessons = 0;
    let existingLessonsAffected = 0;
    let totalClips = 0;
    let newClips = 0;
    let duplicateClips = 0;
    let unchangedClips = 0;
    let invalidRows = 0;
    let totalDurationSec = 0;

    for (const row of plannedRows) {
      if (row.status === 'invalid') invalidRows++;
      else if (row.status === 'duplicate_clip') duplicateClips++;
      else if (row.status === 'unchanged') unchangedClips++;
      else if (row.status === 'new_clip') newClips++;
    }

    const sortedGroups = [...lessonGroups.values()].sort((a, b) => {
      if (a.chapterNumber !== b.chapterNumber) return a.chapterNumber - b.chapterNumber;
      return a.lessonSeq - b.lessonSeq;
    });

    for (const group of sortedGroups) {
      chaptersAffected.add(group.chapterNumber);
      if (group.clips.length === 1) {
        group.clips[0].title = group.rawTitle || group.title;
      } else {
        group.clips.forEach((c, i) => {
          c.title = `${group.rawTitle || group.title} (Part ${i + 1})`;
        });
      }
      totalClips += group.clips.length;
      totalDurationSec += group.clips.reduce((s, c) => s + c.durationSec, 0);

      const hasNewClip = group.clips.some(c => !c.existingMatch);
      const replacesExisting = replaceClips && group.existingLessonId && group.existingClipsCount > 0;
      const metaChanged = group.titleChanged || group.objectiveChanged;

      if (group.hasConflict || group.rows.every(r => r.status === 'invalid')) {
        group.status = 'invalid';
      } else if (!group.existingLessonId) {
        group.status = 'new_lesson';
        newLessons++;
      } else if (metaChanged || hasNewClip || replacesExisting) {
        group.status = 'lesson_updated';
        existingLessonsAffected++;
        if (metaChanged) {
          group.rows.forEach(r => {
            if (r.status === 'unchanged') {
              r.status = 'lesson_updated';
              r.statusLabel = CSV_STATUS_LABELS.lesson_updated;
            }
          });
        }
      } else {
        group.status = 'unchanged';
        existingLessonsAffected++;
      }
      group.statusLabel = CSV_STATUS_LABELS[group.status] || group.status;
    }

    if (replaceClips && sortedGroups.some(g => g.existingLessonId && g.existingClipsCount > 0)) {
      warnings.push({
        row: 0,
        message: 'Replace mode is enabled: existing video clips on affected lessons will be replaced by the clips in this CSV.'
      });
    }

    return {
      valid: errors.length === 0,
      subject,
      subjectTitle,
      replaceClips,
      errors,
      warnings,
      rows: plannedRows,
      lessons: sortedGroups,
      summary: {
        totalRows: plannedRows.length,
        uniqueLessons: sortedGroups.length,
        chaptersAffected: chaptersAffected.size,
        newLessons,
        existingLessonsAffected,
        totalClips,
        newClips,
        duplicateClips,
        unchangedClips,
        invalidRows,
        totalDurationSec,
        totalDurationLabel: formatSecondsClock(totalDurationSec)
      }
    };
  }

  function cleanCourseDef(k) {
    const def = JSON.parse(JSON.stringify(k));
    if (!def) return def;
    delete def.lessons;
    delete def.tests;
    let globalIndex = 0;
    (def.units || []).forEach(u => {
      delete u.number;
      (u.lessons || []).forEach(l => {
        const pos = globalIndex++;
        delete l.unit;
        delete l.quiz;
        const secs = (l.clips || []).reduce(
          (s, c) => s + (Number.isFinite(c.end) && Number.isFinite(c.start) ? c.end - c.start : 0),
          0
        );
        if (l.minutes == null || (secs > 0 && l.minutes === Math.ceil(secs / 60))) delete l.minutes;
        if (l.pyq === pos + 1) delete l.pyq;
      });
      if (u.test) {
        delete u.test.unit;
        delete u.test.unitTitle;
        delete u.test.total;
        if (u.test.key === u.test.id) delete u.test.key;
      }
    });
    (def.mocks || []).forEach(m => delete m.total);
    return def;
  }

  function ensureVideoAsset(def, clip) {
    def.sources = Array.isArray(def.sources) ? def.sources : [];
    def.media = def.media && typeof def.media === 'object' ? def.media : {};

    if (clip.provider === 'private-stream') {
      if (!Object.prototype.hasOwnProperty.call(def.media, clip.assetId)) {
        throw new Error(`Private video asset "${clip.assetId}" is not registered in ${def.subject} media.`);
      }
      return clip.assetId;
    }

    const ytId = clip.videoId;
    // Reuse existing source & media entry if this YouTube video ID is already registered
    const existingSrc = def.sources.find(s => s && s.kind === 'youtube' && _extractYtId(s.ref || s.url) === ytId);
    if (existingSrc) {
      const existingAssetId = Object.keys(def.media).find(
        id => def.media[id]?.source === existingSrc.id && def.media[id]?.provider === 'youtube'
      );
      if (existingAssetId) return existingAssetId;
    }

    let assetId = makeYoutubeAssetSlug(def.id || def.subject, ytId);
    let suffix = 1;
    while (def.sources.some(s => s.id === assetId && s.ref !== ytId)) {
      suffix++;
      assetId = `${makeYoutubeAssetSlug(def.id || def.subject, ytId)}-${suffix}`;
    }
    if (!def.sources.some(s => s.id === assetId)) {
      def.sources.push({ id: assetId, kind: 'youtube', ref: ytId, title: clip.title || ytId });
    }
    if (!def.media[assetId]) {
      def.media[assetId] = { title: clip.title || ytId, source: assetId, provider: 'youtube' };
    }
    return assetId;
  }

  function validateCoursePayload(def) {
    const issues = [];
    if (!def || typeof def !== 'object') return ['Merged course definition is missing.'];
    if (def.schema !== 1) issues.push('Course schema must be 1.');
    if (!Array.isArray(def.units) || !def.units.length) issues.push('Course must have at least one chapter.');
    const lessonIds = new Set();
    const segmentIds = new Set();
    const topicIds = new Set();
    let count = 0;

    for (const u of def.units || []) {
      if (!String(u?.title || '').trim()) issues.push('Every chapter needs a title.');
      for (const l of u?.lessons || []) {
        count++;
        if (!SAFE_ID_RE.test(l?.id || '')) issues.push(`Invalid lesson ID "${l?.id || ''}".`);
        if (lessonIds.has(l.id)) issues.push(`Duplicate lesson ID "${l.id}".`);
        lessonIds.add(l.id);
        if (!String(l?.title || '').trim()) issues.push(`Lesson ${l.id} needs a title.`);
        for (const c of l?.clips || []) {
          if (!SAFE_ID_RE.test(c?.id || '')) issues.push(`Invalid segment ID "${c?.id || ''}" in ${l.id}.`);
          if (segmentIds.has(c.id)) issues.push(`Duplicate segment ID "${c.id}".`);
          segmentIds.add(c.id);
          if (!Number.isFinite(c.start) || c.start < 0) issues.push(`Segment ${c.id} has invalid start time.`);
          if (!c.fullVideo && (!Number.isFinite(c.end) || c.end <= c.start)) {
            issues.push(`Segment ${c.id} end must be greater than start.`);
          }
          const asset = c.asset || def.video;
          if (!asset || !def.media || !Object.prototype.hasOwnProperty.call(def.media, asset)) {
            issues.push(`Segment ${c.id} references missing media asset "${asset || ''}".`);
          }
        }
        for (const t of l?.topics || []) {
          if (t?.id) {
            if (!SAFE_ID_RE.test(t.id)) issues.push(`Invalid topic ID "${t.id}".`);
            if (topicIds.has(t.id)) issues.push(`Duplicate topic ID "${t.id}".`);
            topicIds.add(t.id);
          }
        }
      }
    }
    if (count === 0) issues.push('Course must contain at least one lesson.');
    return issues;
  }

  function applyCsvImportPlan(course, plan, options = {}) {
    if (!plan || !plan.valid) {
      const msg = plan?.errors?.[0]?.message || 'Cannot apply an invalid CSV import plan.';
      throw new Error(msg);
    }
    if (!course || course.subject !== plan.subject) {
      throw new Error(`Subject mismatch: plan is for ${plan.subject}, course is ${course?.subject || 'none'}.`);
    }

    const replaceClips = options.replaceClips !== undefined ? !!options.replaceClips : !!plan.replaceClips;
    const def = JSON.parse(JSON.stringify(course));
    const usedLessonIds = new Set(options.reservedIds || []);
    const usedClipIds = new Set();

    for (const u of def.units || []) {
      for (const l of u?.lessons || []) {
        if (l?.id) usedLessonIds.add(l.id);
        for (const c of l?.clips || []) {
          if (c?.id) usedClipIds.add(c.id);
        }
      }
    }

    const changedLessonIds = [];

    for (const group of plan.lessons) {
      const unit = def.units[group.chapterNumber - 1];
      if (!unit) throw new Error(`Chapter ${group.chapterNumber} does not exist in ${def.subject}.`);
      unit.lessons = Array.isArray(unit.lessons) ? unit.lessons : [];

      let lesson = group.existingLessonId
        ? unit.lessons.find(l => l.id === group.existingLessonId)
        : null;

      if (!lesson) {
        const newId = nextStableLessonId(def, usedLessonIds);
        usedLessonIds.add(newId);
        const maxPyq = Math.max(0, ...def.units.flatMap(u => u.lessons || []).map(l => Number(l.pyq) || 0));
        lesson = {
          id: newId,
          title: group.title,
          topics: [{ id: `${newId}-t1`, title: group.rawTitle || group.title, objective: group.objective || '' }],
          clips: [],
          resources: [],
          pyq: maxPyq + 1
        };
        unit.lessons.push(lesson);
        changedLessonIds.push(newId);
      } else {
        let modified = false;
        if (group.title && lesson.title !== group.title) {
          lesson.title = group.title;
          modified = true;
        }
        lesson.topics = Array.isArray(lesson.topics) && lesson.topics.length
          ? lesson.topics
          : [{ id: `${lesson.id}-t1`, title: group.rawTitle || lesson.title, objective: '' }];
        if (group.objective !== undefined && (lesson.topics[0].objective || '') !== group.objective) {
          lesson.topics[0].objective = group.objective;
          modified = true;
        }
        if (modified) changedLessonIds.push(lesson.id);
      }

      const existingClips = Array.isArray(lesson.clips) ? lesson.clips : [];
      const existingFps = new Set(
        existingClips.map(c => clipFingerprint(
          group.lessonNumber,
          resolveExistingClipIdentity(def, c),
          c.start,
          c.end
        ))
      );

      if (replaceClips) {
        // Reclaim only this lesson's previous clip IDs cleanly if replacing
        existingClips.forEach(c => usedClipIds.delete(c.id));
        lesson.clips = group.clips.map(clip => {
          const assetId = ensureVideoAsset(def, clip);
          const id = nextStableClipId(lesson.id, usedClipIds);
          return {
            id,
            title: clip.title,
            asset: assetId,
            start: clip.startSec,
            end: clip.endSec
          };
        });
        if (!changedLessonIds.includes(lesson.id)) changedLessonIds.push(lesson.id);
      } else {
        lesson.clips = existingClips.slice();
        let added = 0;
        for (const clip of group.clips) {
          if (existingFps.has(clip.fingerprint)) continue; // Preserve existing identical clip
          const assetId = ensureVideoAsset(def, clip);
          const id = nextStableClipId(lesson.id, usedClipIds);
          lesson.clips.push({
            id,
            title: clip.title,
            asset: assetId,
            start: clip.startSec,
            end: clip.endSec
          });
          existingFps.add(clip.fingerprint);
          added++;
        }
        if (added > 0 && !changedLessonIds.includes(lesson.id)) changedLessonIds.push(lesson.id);
      }

      if (lesson.clips.length > 0) {
        delete lesson.notice;
      } else if (!lesson.resources?.length && !String(lesson.notice || '').trim()) {
        lesson.notice = 'Video resource pending. This lesson will be available once its lecture has been added.';
      }
    }

    const cleaned = cleanCourseDef(def);
    const issues = validateCoursePayload(cleaned);
    if (issues.length) {
      throw new Error('Merged course validation failed: ' + issues.join(' '));
    }

    return {
      course: cleaned,
      changedLessonIds,
      summary: plan.summary
    };
  }

  /* ---------- Creator Console UI ---------- */

  function _statusBadge(status) {
    const label = CSV_STATUS_LABELS[status] || status;
    return `<span class="csv-badge csv-badge-${_esc(status)}">${_esc(label)}</span>`;
  }

  function _renderPreviewHtml(plan) {
    if (!plan) return '';
    const s = plan.summary;
    const kpis = [
      `Rows: <b>${s.totalRows}</b>`,
      `Lessons: <b>${s.uniqueLessons}</b>`,
      `Chapters affected: <b>${s.chaptersAffected}</b>`,
      `New lessons: <b>${s.newLessons}</b>`,
      `Existing affected: <b>${s.existingLessonsAffected}</b>`,
      `Video clips: <b>${s.totalClips}</b>`,
      `Total duration: <b>${_esc(s.totalDurationLabel)}</b>`,
      `Errors: <b class="${plan.errors.length ? 'csv-num-bad' : ''}">${plan.errors.length}</b>`,
      `Warnings: <b class="${plan.warnings.length ? 'csv-num-warn' : ''}">${plan.warnings.length}</b>`
    ].join('<span class="meta-sep" aria-hidden="true">·</span>');

    const errHtml = plan.errors.length
      ? `<div class="csv-alert csv-alert-error" role="alert"><strong>${plan.errors.length} blocking error(s) — fix before importing:</strong><ul>${plan.errors.slice(0, 25).map(e => `<li>${_esc(e.message)}</li>`).join('')}${plan.errors.length > 25 ? `<li>…and ${plan.errors.length - 25} more error(s).</li>` : ''}</ul></div>`
      : '';

    const warnHtml = plan.warnings.length
      ? `<div class="csv-alert csv-alert-warn" role="status"><strong>${plan.warnings.length} warning(s):</strong><ul>${plan.warnings.slice(0, 15).map(w => `<li>${_esc(w.message)}</li>`).join('')}${plan.warnings.length > 15 ? `<li>…and ${plan.warnings.length - 15} more warning(s).</li>` : ''}</ul></div>`
      : '';

    const groupedHtml = plan.lessons.map(g => {
      const metaNote = g.existingLessonId
        ? `<small class="mu">Maps to existing lesson <code>${_esc(g.existingLessonId)}</code> (${g.existingClipsCount} existing clip${g.existingClipsCount === 1 ? '' : 's'})${g.titleChanged ? ' · Title updated' : ''}${g.objectiveChanged ? ' · Objective updated' : ''}</small>`
        : `<small class="mu">Creates new lesson in Chapter ${g.chapterNumber}: ${_esc(g.chapterTitle)}</small>`;

      const rowsHtml = g.rows.map(r => `
        <tr class="csv-row-${_esc(r.status)}">
          <td data-label="Lesson #"><code>${_esc(r.lesson_number)}</code></td>
          <td data-label="Title">${_esc(r.lesson_title)}</td>
          <td data-label="Objective" class="csv-cell-obj">${_esc(r.learning_objective || '—')}</td>
          <td data-label="Video URL" class="csv-cell-url">${_esc(r.video_url || '—')}</td>
          <td data-label="Start"><code>${_esc(r.start_time || '—')}</code></td>
          <td data-label="End"><code>${_esc(r.end_time || '—')}</code></td>
          <td data-label="Duration"><code>${_esc(r.durationLabel)}</code></td>
          <td data-label="Status">${_statusBadge(r.status)}${r.errors.length ? `<div class="csv-row-err">${_esc(r.errors[0].message)}</div>` : ''}</td>
        </tr>`).join('');

      return `<div class="csv-group">
        <div class="csv-group-head">
          <div>
            <strong>Ch ${g.chapterNumber} · Lesson ${_esc(g.lessonNumber)} — ${_esc(g.rawTitle || g.title)}</strong>
            ${metaNote}
          </div>
          <div class="csv-group-meta">
            <span class="mu">${g.clips.length} clip${g.clips.length === 1 ? '' : 's'}</span>
            ${_statusBadge(g.status)}
          </div>
        </div>
        <div class="csv-table-wrap">
          <table class="csv-table">
            <thead>
              <tr>
                <th>lesson_number</th>
                <th>lesson_title</th>
                <th>learning_objective</th>
                <th>video_url</th>
                <th>start_time</th>
                <th>end_time</th>
                <th>duration</th>
                <th>status</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>`;
    }).join('');

    const orphanInvalid = plan.rows.filter(r => r.status === 'invalid' && !r.lessonKey);
    const orphanHtml = orphanInvalid.length
      ? `<div class="csv-group">
          <div class="csv-group-head"><strong>Invalid rows (unmapped)</strong>${_statusBadge('invalid')}</div>
          <div class="csv-table-wrap">
            <table class="csv-table">
              <thead><tr><th>lesson_number</th><th>lesson_title</th><th>learning_objective</th><th>video_url</th><th>start_time</th><th>end_time</th><th>duration</th><th>status</th></tr></thead>
              <tbody>${orphanInvalid.map(r => `<tr class="csv-row-invalid">
                <td data-label="Lesson #"><code>${_esc(r.lesson_number || '—')}</code></td>
                <td data-label="Title">${_esc(r.lesson_title || '—')}</td>
                <td data-label="Objective">${_esc(r.learning_objective || '—')}</td>
                <td data-label="Video URL">${_esc(r.video_url || '—')}</td>
                <td data-label="Start"><code>${_esc(r.start_time || '—')}</code></td>
                <td data-label="End"><code>${_esc(r.end_time || '—')}</code></td>
                <td data-label="Duration">—</td>
                <td data-label="Status">${_statusBadge('invalid')}<div class="csv-row-err">${_esc(r.errors[0]?.message || 'Invalid row')}</div></td>
              </tr>`).join('')}</tbody>
            </table>
          </div>
        </div>`
      : '';

    return `
      <div class="home-meta-strip csv-kpi-strip" aria-label="Validation summary">${kpis}</div>
      ${errHtml}
      ${warnHtml}
      ${groupedHtml}
      ${orphanHtml}
    `;
  }

  function renderPanel(initialSubject = '', deps = null) {
    const theory = _resolveGlobal('THEORY', deps);
    const subjects = Array.isArray(theory) ? theory : ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'];
    const selected = initialSubject && subjects.includes(initialSubject) ? initialSubject : 'ML';
    const subjectsMap = _resolveGlobal('S', deps) || {};
    return `
      <section class="glass student-section csv-importer" id="csv-importer">
        <div class="row csv-head">
          <div>
            <h3>Import Course CSV</h3>
            <p class="mu">Upload a structured CSV to populate chapters, lessons, learning objectives, and video portions inside a subject draft. Publishing stays a separate step inside Course Studio.</p>
          </div>
          <button type="button" class="btn" id="csv-download-template">Download CSV template</button>
        </div>

        <div class="csv-step-grid">
          <div class="csv-step-card">
            <label for="csv-subject" class="csv-label">1. Select target subject</label>
            <select id="csv-subject" style="width:100%;">
              ${subjects.map(c => `<option value="${_esc(c, deps)}" ${c === selected ? 'selected' : ''}>${_esc(c, deps)} — ${_esc(subjectsMap[c]?.[0] || c, deps)}</option>`).join('')}
            </select>
            <div id="csv-subject-info" class="mu csv-subject-info"></div>
          </div>

          <div class="csv-step-card">
            <span class="csv-label">2. Upload CSV file</span>
            <div class="csv-dropzone" id="csv-dropzone" tabindex="0" role="button" aria-label="Upload CSV file by dragging and dropping or browsing files">
              <input id="csv-file-input" class="csv-file-input" type="file" accept=".csv,text/csv,application/vnd.ms-excel" aria-label="Select CSV file">
              <strong id="csv-drop-title">Drop a CSV file here or browse from your computer</strong>
              <div class="csv-upload-actions">
                <button type="button" class="btn" id="csv-browse-btn">Browse Files</button>
              </div>
              <small class="mu" id="csv-file-meta">Columns: lesson_number, lesson_title, learning_objective, video_url, start_time, end_time</small>
            </div>
          </div>
        </div>

        <div class="csv-options-row">
          <label class="csv-check-label">
            <input type="checkbox" id="csv-replace-clips">
            <span>Replace existing video clips on affected lessons <small class="mu">(default: safe merge — preserves existing clips not listed in the CSV)</small></span>
          </label>
        </div>

        <div id="csv-preview" aria-live="polite"></div>

        <div class="csv-commit-bar">
          <div id="csv-status" class="mu" aria-live="polite">Select a subject and upload a CSV file to preview changes.</div>
          <div class="row studio-action-row">
            <button type="button" class="btn" id="csv-clear" disabled>Clear</button>
            <button type="button" class="cta" id="csv-import-btn" disabled>Import to Draft</button>
          </div>
        </div>
        <div id="csv-result" aria-live="polite"></div>
      </section>
    `;
  }

  function mountPanel(initialSubject = '', deps = null) {
    const doc = root.document;
    const panel = doc?.querySelector?.('#csv-importer');
    const acc = _resolveGlobal('account', deps);
    if (!panel || !acc?.isOwner) return false;
    if (panel.dataset && panel.dataset.csvMounted === '1') return true;
    if (panel.dataset) panel.dataset.csvMounted = '1';

    const subSel = panel.querySelector('#csv-subject');
    const subInfo = panel.querySelector('#csv-subject-info');
    const dropzone = panel.querySelector('#csv-dropzone');
    const fileInput = panel.querySelector('#csv-file-input');
    const browseBtn = panel.querySelector('#csv-browse-btn');
    const dropTitle = panel.querySelector('#csv-drop-title');
    const fileMeta = panel.querySelector('#csv-file-meta');
    const replaceChk = panel.querySelector('#csv-replace-clips');
    const previewEl = panel.querySelector('#csv-preview');
    const statusEl = panel.querySelector('#csv-status');
    const resultEl = panel.querySelector('#csv-result');
    const btnImport = panel.querySelector('#csv-import-btn');
    const btnClear = panel.querySelector('#csv-clear');
    const btnTemplate = panel.querySelector('#csv-download-template');

    if (initialSubject && subSel && [...subSel.options].some(o => o.value === initialSubject)) {
      subSel.value = initialSubject;
    }

    const state = {
      subject: subSel ? subSel.value : 'ML',
      filename: '',
      csvText: '',
      plan: null,
      busy: false,
      draftCache: null
    };

    const getBaseCourse = c => {
      try {
        const cv = _resolveGlobal('courseView', deps);
        const lc = _resolveGlobal('loadedCourses', deps);
        return (typeof cv === 'function' ? cv(c) : null) || lc?.get?.(c) || null;
      } catch {
        return null;
      }
    };
    const getClient = () => {
      try {
        const currentAcc = _resolveGlobal('account', deps);
        return currentAcc?.client || null;
      } catch {
        return null;
      }
    };
    const getAsk = () => {
      const fn = _resolveGlobal('ask', deps);
      return typeof fn === 'function' ? fn : null;
    };

    function showError(message, detail = '') {
      statusEl.textContent = message;
      resultEl.innerHTML = `<div class="csv-alert csv-alert-error" role="alert"><strong>${_esc(message, deps)}</strong>${detail ? `<div class="mu" style="margin-top:4px;">${_esc(detail, deps)}</div>` : ''}</div>`;
    }

    function updateSubjectInfo() {
      const k = getBaseCourse(state.subject);
      if (!k) {
        subInfo.textContent = 'No curriculum loaded for this subject.';
        return;
      }
      const chapters = k.units?.length || 0;
      const lessons = k.lessons?.length || (k.units || []).flatMap(u => u.lessons || []).length;
      const cnNote = state.subject === 'CN'
        ? ' · CN uses private-stream delivery; reference existing private asset IDs (e.g., cn-lecture) or existing CN source videos.'
        : '';
      subInfo.textContent = `${k.title} (${chapters} chapters, ${lessons} existing lessons)${cnNote}`;
    }

    async function loadActiveDraft(subject) {
      const client = getClient();
      const base = getBaseCourse(subject);
      if (!client) return { course: base, revision: 0 };
      const { data, error } = await client
        .from('curriculum_drafts')
        .select('payload,revision')
        .eq('subject', subject)
        .maybeSingle();
      if (error) throw error;
      if (data?.payload) {
        return { course: data.payload, revision: Number(data.revision) };
      }
      return { course: base, revision: 0 };
    }

    function refreshPreview(preserveResult = false) {
      updateSubjectInfo();
      if (!preserveResult) resultEl.innerHTML = '';
      if (!state.csvText) {
        state.plan = null;
        previewEl.innerHTML = '';
        btnImport.disabled = true;
        btnClear.disabled = !state.filename;
        dropTitle.textContent = state.filename || 'Drop a CSV file here or browse from your computer';
        if (!state.filename) {
          fileMeta.textContent = 'Columns: lesson_number, lesson_title, learning_objective, video_url, start_time, end_time';
          statusEl.textContent = 'Select a subject and upload a CSV file to preview changes.';
        }
        return;
      }

      const activeCourse = state.draftCache?.subject === state.subject
        ? state.draftCache.course
        : getBaseCourse(state.subject);

      const plan = buildCsvImportPlan(activeCourse, state.csvText, {
        replaceClips: !!replaceChk.checked
      });
      state.plan = plan;
      dropTitle.textContent = state.filename || 'CSV loaded';
      fileMeta.textContent = `${plan.summary.totalRows} row(s) parsed · ${plan.summary.uniqueLessons} unique lesson(s)`;
      previewEl.innerHTML = _renderPreviewHtml(plan);
      btnClear.disabled = false;

      if (!plan.valid) {
        btnImport.disabled = true;
        statusEl.textContent = `Blocked: ${plan.errors.length} validation error(s). Fix them and re-upload.`;
      } else if (!getClient()) {
        btnImport.disabled = true;
        statusEl.textContent = 'Validated — sign in with your owner account to save to the remote draft.';
      } else {
        btnImport.disabled = state.busy;
        statusEl.textContent = `Ready to import ${plan.summary.newLessons} new lesson(s) and ${plan.summary.totalClips} clip(s) into ${state.subject} draft.`;
      }
    }

    async function handleFile(file) {
      if (!file) return;
      state.filename = file.name || 'selected.csv';
      dropTitle.textContent = state.filename;
      btnClear.disabled = false;
      resultEl.innerHTML = '';

      const isCsvExt = /\.csv$/i.test(state.filename);
      const isAllowedMime = !file.type || /csv|plain|excel/i.test(file.type);
      if (!isCsvExt && !isAllowedMime) {
        state.csvText = '';
        state.plan = null;
        previewEl.innerHTML = '';
        btnImport.disabled = true;
        fileMeta.textContent = `Unsupported file type: ${file.type || 'unknown'}`;
        showError('Please upload a .csv file.', `Selected file "${state.filename}" does not look like a CSV file.`);
        return;
      }

      fileMeta.textContent = 'Reading and parsing CSV…';
      statusEl.textContent = `Reading "${state.filename}"…`;
      btnImport.disabled = true;

      let text = '';
      try {
        if (typeof file.text === 'function') {
          text = await file.text();
        } else {
          text = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result ?? ''));
            reader.onerror = () => reject(reader.error || new Error('Could not read file.'));
            reader.readAsText(file, 'utf-8');
          });
        }
      } catch (err) {
        state.csvText = '';
        state.plan = null;
        previewEl.innerHTML = '';
        fileMeta.textContent = 'Failed to read file.';
        showError(`Could not read "${state.filename}".`, err?.message || String(err));
        return;
      }

      state.csvText = text;
      statusEl.textContent = `Validating "${state.filename}" against ${state.subject} curriculum…`;

      let draftWarning = '';
      try {
        const draft = await loadActiveDraft(state.subject);
        state.draftCache = { subject: state.subject, ...draft };
      } catch (err) {
        state.draftCache = null;
        draftWarning = `Could not load latest remote draft for ${state.subject} (${err?.message || err}). Preview is using the local baseline curriculum.`;
      }

      refreshPreview(false);
      if (draftWarning) {
        resultEl.innerHTML = `<div class="csv-alert csv-alert-warn" role="status">${_esc(draftWarning, deps)}</div>`;
      }
    }

    function openFilePicker() {
      if (!fileInput) return;
      // Clearing value allows re-selecting the exact same file to fire a new change event.
      fileInput.value = '';
      fileInput.click();
    }

    btnTemplate?.addEventListener('click', () => {
      try {
        const blob = new Blob([CSV_TEMPLATE], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = doc.createElement('a');
        a.href = url;
        a.download = 'course-import-template.csv';
        doc.body?.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        statusEl.textContent = 'Downloaded course-import-template.csv.';
      } catch (err) {
        showError('Could not download CSV template.', err?.message || String(err));
      }
    });

    subSel?.addEventListener('change', async () => {
      state.subject = subSel.value;
      state.draftCache = null;
      if (state.csvText) {
        statusEl.textContent = `Re-validating "${state.filename}" for ${state.subject}…`;
        try {
          const draft = await loadActiveDraft(state.subject);
          state.draftCache = { subject: state.subject, ...draft };
        } catch (err) {
          state.draftCache = null;
          resultEl.innerHTML = `<div class="csv-alert csv-alert-warn" role="status">Could not load remote draft for ${_esc(state.subject, deps)} (${_esc(err?.message || err, deps)}). Using local baseline curriculum.</div>`;
        }
      }
      refreshPreview();
    });

    replaceChk?.addEventListener('change', () => refreshPreview());

    browseBtn?.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      openFilePicker();
    });

    dropzone?.addEventListener('click', e => {
      if (e.target === fileInput || e.target?.closest?.('#csv-browse-btn')) return;
      openFilePicker();
    });
    dropzone?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openFilePicker();
      }
    });
    dropzone?.addEventListener('dragenter', e => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone?.addEventListener('dragover', e => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
      dropzone.classList.add('is-dragover');
    });
    dropzone?.addEventListener('dragleave', e => {
      if (!e.relatedTarget || !dropzone.contains(e.relatedTarget)) {
        dropzone.classList.remove('is-dragover');
      }
    });
    dropzone?.addEventListener('drop', e => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (!file) {
        showError('No file detected in drop.', 'Drop a single .csv file onto the upload area or click Browse Files.');
        return;
      }
      handleFile(file);
    });
    fileInput?.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) handleFile(file);
    });

    btnClear?.addEventListener('click', () => {
      state.filename = '';
      state.csvText = '';
      state.plan = null;
      state.draftCache = null;
      if (fileInput) fileInput.value = '';
      if (replaceChk) replaceChk.checked = false;
      refreshPreview();
    });

    btnImport?.addEventListener('click', async () => {
      if (!state.plan?.valid || state.busy) return;
      const client = getClient();
      if (!client) {
        showError('Sign in as owner to import.', 'Remote draft saving requires an authenticated owner session.');
        return;
      }
      const modeText = replaceChk.checked
        ? 'Existing video clips on affected lessons will be REPLACED by the clips in this CSV.'
        : 'Existing lessons and clips absent from the CSV will be preserved (safe merge).';
      const confirmHtml = `<h3>Import into ${_esc(state.subject, deps)} draft?</h3>
        <p class="mu">
          Lessons created: <b>${state.plan.summary.newLessons}</b><br>
          Existing lessons affected: <b>${state.plan.summary.existingLessonsAffected}</b><br>
          Video clips: <b>${state.plan.summary.totalClips}</b> (${_esc(state.plan.summary.totalDurationLabel, deps)})<br>
          ${_esc(modeText, deps)}
        </p>
        <p class="mu">This saves to the <b>draft only</b>. Students will not see changes until you review and publish in Course Studio.</p>`;

      const executeImport = async () => {
        state.busy = true;
        btnImport.disabled = true;
        statusEl.textContent = 'Saving imported draft…';
        try {
          const latest = await loadActiveDraft(state.subject);
          const freshPlan = buildCsvImportPlan(latest.course, state.csvText, {
            replaceClips: !!replaceChk.checked
          });
          if (!freshPlan.valid) {
            state.draftCache = { subject: state.subject, ...latest };
            state.plan = freshPlan;
            previewEl.innerHTML = _renderPreviewHtml(freshPlan);
            showError(`Blocked: ${freshPlan.errors.length} validation error(s) against the latest server draft.`);
            return;
          }
          const applied = applyCsvImportPlan(latest.course, freshPlan, {
            replaceClips: !!replaceChk.checked
          });
          const { data: newRevision, error } = await client.rpc('curriculum_save_draft', {
            p_subject: state.subject,
            p_payload: applied.course,
            p_expected_revision: latest.revision
          });
          if (error) throw error;

          state.draftCache = { subject: state.subject, course: applied.course, revision: Number(newRevision) };
          statusEl.textContent = `✓ Imported to ${state.subject} draft (revision ${newRevision}). Not yet published to students.`;
          resultEl.innerHTML = `<div class="csv-alert csv-alert-ok">
            <strong>Draft import complete — ${_esc(state.subject, deps)} (revision ${_esc(newRevision, deps)})</strong>
            <p class="mu">${applied.summary.newLessons} new lesson(s), ${applied.summary.existingLessonsAffected} existing lesson(s) affected, ${applied.summary.totalClips} clip(s) saved. Nothing has been published yet.</p>
            <button type="button" class="cta" data-go="console/studio/${_esc(state.subject, deps)}">Open in Course Studio to review &amp; publish</button>
          </div>`;
        } catch (err) {
          showError('Import failed — no changes were written.', err?.message || String(err));
        } finally {
          state.busy = false;
          btnImport.disabled = !state.plan?.valid;
        }
      };

      const askFn = getAsk();
      if (askFn) askFn(confirmHtml, 'Import to draft', executeImport);
      else executeImport();
    });

    updateSubjectInfo();
    return true;
  }

  const api = {
    CSV_COLUMNS,
    CSV_STATUS_LABELS,
    CSV_TEMPLATE,
    csvTemplateContent: () => CSV_TEMPLATE,
    formatSecondsClock,
    parseStrictTimestamp,
    parseLessonNumber,
    normalizeCsvVideoSource,
    parseCsvRecords,
    parseCsvText,
    buildCsvImportPlan,
    applyCsvImportPlan,
    validateCoursePayload,
    renderPanel,
    mountPanel
  };

  root.csvImporter = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
