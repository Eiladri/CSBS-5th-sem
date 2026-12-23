/* Mission 9+ Universal Custom Video Player.
   Subject-independent player supporting:
     - Full-length MP4 with timestamp boundaries (start = sourceStart, end = sourceEnd)
     - Pre-extracted MP4 clips (start = 0, end = clip duration, keeping sourceStart/sourceEnd for display)
     - Authorized Google Drive streaming via /api/video?asset=<assetId>
     - Owner-local development playback on localhost / 127.0.0.1
     - Direct authorized URLs and future HLS source descriptor hook
   Preserves all Mission 9+ custom controls, keyboard shortcuts, and seamless segment switching. */
(function (root) {
  let activeClip = null;
  let sessionToken = 0;
  let activeAbort = null;
  let prefetchAbort = null;
  let prefetchedUrl = '';
  const metricsLog = root.MISSION9_MEDIA_METRICS || (root.MISSION9_MEDIA_METRICS = []);

  function recordMetric(entry) {
    metricsLog.push({ ...entry, timestamp: new Date().toISOString() });
    if (metricsLog.length > 50) metricsLog.shift();
  }

  function formatRange(clip) {
    const fmt = root.CourseProgress.formatClock;
    const s = Number.isFinite(clip.sourceStart) ? clip.sourceStart : (clip.start || 0);
    const e = Number.isFinite(clip.sourceEnd) ? clip.sourceEnd : clip.end;
    return Number.isFinite(e) ? `${fmt(s)} – ${fmt(e)}` : `${fmt(s)} – end`;
  }

  function clipDurationLabel(clip) {
    const dur = Number.isFinite(clip.end) ? Math.max(0, clip.end - (clip.start || 0))
      : Number.isFinite(clip.sourceEnd) && Number.isFinite(clip.sourceStart) ? Math.max(0, clip.sourceEnd - clip.sourceStart) : null;
    return dur ? `${Math.ceil(dur / 60)} min at 1×` : 'Duration unconfirmed';
  }

  function resolveSource(course, lesson, clip) {
    const source = root.CourseRegistry.getSourceById(course, clip.sourceId) || {};
    const assetId = clip.assetId || source.assetId || course.defaultAssetId || '';
    const isLocalHost = typeof location !== 'undefined' && ['localhost', '127.0.0.1'].includes(location.hostname);
    const localPath = clip.localPath || source.localPath || course.localVideoPath || '';
    const mode = clip.mode || source.mode || (clip.extracted ? 'extracted-clip' : 'full-mp4');

    const acct = typeof account !== 'undefined' ? account : root.account;
    // Owner-local development file playback (never forced on remote students).
    if (acct?.isOwner && isLocalHost && localPath) {
      return { kind: 'local-dev', mode, url: localPath, assetId, requiresAuth: false, hls: false };
    }
    if (mode === 'hls' && clip.directUrl) {
      return { kind: 'hls', mode, url: clip.directUrl, assetId, requiresAuth: false, hls: true };
    }
    if (clip.directUrl && /^https:\/\//.test(clip.directUrl)) {
      return { kind: 'direct-url', mode, url: clip.directUrl, assetId, requiresAuth: false, hls: false };
    }
    if (assetId) {
      return {
        kind: 'drive-stream',
        mode,
        url: `/api/video?asset=${encodeURIComponent(assetId)}`,
        assetId,
        requiresAuth: true,
        hls: false
      };
    }
    if (source.url || clip.url) {
      return { kind: 'external', mode, url: clip.url || source.url, assetId: '', requiresAuth: false, hls: false };
    }
    return { kind: 'none', mode, url: '', assetId: '', requiresAuth: false, hls: false };
  }

  function canPrefetch() {
    const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
    if (!conn) return true;
    if (conn.saveData) return false;
    return !['slow-2g', '2g', '3g'].includes(conn.effectiveType);
  }

  function cancelPrefetch() {
    if (prefetchAbort) {
      prefetchAbort.abort();
      prefetchAbort = null;
    }
  }

  function prefetchNextSegment(course, lesson, clipIndex, currentUrl) {
    cancelPrefetch();
    if (!canPrefetch()) return;
    const next = root.CourseNavigation.resolveAdjacentVideo(course, lesson, clipIndex, 'Segment', 1);
    if (!next) return;
    const nextClip = next.lesson.clips[next.clipIndex];
    const resolved = resolveSource(course, next.lesson, nextClip);
    // Avoid duplicate downloads when the next segment lives in the exact same full-length file.
    if (!resolved.url || resolved.url === currentUrl || resolved.url === prefetchedUrl || resolved.kind === 'external' || resolved.kind === 'none') return;
    if (typeof fetch !== 'function') return;
    prefetchedUrl = resolved.url;
    prefetchAbort = new AbortController();
    fetch(resolved.url, {
      method: 'GET',
      headers: { Range: 'bytes=0-131071' },
      signal: prefetchAbort.signal,
      credentials: 'same-origin'
    }).catch(() => {});
  }

  function setupVideoOverlay(box, video) {
    const panel = box.querySelector('.course-panel,.cn-panel');
    let timer, dragging = false, firstTap = false;
    function reveal() {
      clearTimeout(timer);
      box.classList.remove('controls-idle');
      if (video.paused || video.ended) return;
      timer = setTimeout(() => {
        const menuOpen = typeof CSS !== 'undefined' && CSS.supports?.('selector(select:open)') && panel.querySelector('select:open');
        if (!video.paused && !dragging && !panel.querySelector(':focus-visible') && !menuOpen) {
          box.classList.add('controls-idle');
        }
      }, 2000);
    }
    const videoEvents = ['playing', 'pause', 'ended', 'seeking', 'seeked', 'ratechange', 'volumechange', 'error'];
    const boxEvents = ['pointermove', 'focusin', 'focusout', 'keydown', 'fullscreenchange'];
    const onPointerDown = ev => {
      firstTap = ev.pointerType === 'touch' && box.classList.contains('controls-idle');
      dragging = ev.target.matches?.('input[type=range]');
      reveal();
    };
    const onPointerEnd = () => { dragging = false; reveal(); };
    const onVideoClick = ev => { if (firstTap) { ev.stopImmediatePropagation(); firstTap = false; } };
    const onPanelPointerUp = ev => { if (ev.target.matches?.('input[type=range]')) box.focus({ preventScroll: true }); };
    const onPanelChange = ev => { if (ev.target.matches?.('select')) box.focus({ preventScroll: true }); };

    videoEvents.forEach(ev => video.addEventListener(ev, reveal));
    boxEvents.forEach(ev => box.addEventListener(ev, reveal));
    box.addEventListener('pointerdown', onPointerDown);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => box.addEventListener(ev, onPointerEnd));
    video.addEventListener('click', onVideoClick, true);
    panel.addEventListener('pointerup', onPanelPointerUp);
    panel.addEventListener('change', onPanelChange);

    return () => {
      clearTimeout(timer);
      videoEvents.forEach(ev => video.removeEventListener(ev, reveal));
      boxEvents.forEach(ev => box.removeEventListener(ev, reveal));
      box.removeEventListener('pointerdown', onPointerDown);
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => box.removeEventListener(ev, onPointerEnd));
      video.removeEventListener('click', onVideoClick, true);
      panel.removeEventListener('pointerup', onPanelPointerUp);
      panel.removeEventListener('change', onPanelChange);
    };
  }

  const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
  const urlOk = v => (typeof safeUrl === 'function' ? safeUrl : root.safeUrl || (() => ''))(v);

  function renderSegments(course, lesson) {
    const clips = lesson.clips || [];
    const recent = root.CourseProgress.getLatestClip(course, [lesson]);
    const selected = recent?.index ?? 0;
    const poster = root.CourseRegistry.getClipPoster(course, lesson, selected);
    const hasPoster = Boolean(poster && (!course.status || course.status === 'published' || lesson.clips[selected]?.thumbnail));

    const posterContent = hasPoster
      ? `<img src="${e(poster)}" alt="${e(lesson.title)}">`
      : `<div class="course-poster-fallback"><div><div class="k">${e(course.shortTitle || course.courseId)}</div><h3>${e(lesson.title)}</h3></div></div>`;

    const deck = `<div class="cn-deck course-deck">
      <div class="k">MISSION 9+ · LESSON PLAYER</div>
      <div id="course-player" class="cn-player course-player">
        <div class="cn-cover cn-poster course-cover course-poster">
          ${posterContent}
          <button class="cta" data-course-clip="${selected}" data-cn-clip="${selected}">▶ ${recent ? `Resume · ${recent.time}` : 'Play segment 1'}</button>
        </div>
      </div>
    </div>`;

    const list = clips.map((clip, i) => {
      const start = Number.isFinite(clip.start) ? clip.start : 0;
      const end = Number.isFinite(clip.end) ? clip.end : null;
      const offset = root.CourseProgress.getClipPosition(course.courseId, lesson.id, i, clip) - start;
      const segPoster = clip.thumbnail || (course.status === 'published' ? root.CourseRegistry.getClipPoster(course, lesson, i) : '');
      const durationMax = end !== null ? Math.max(1, end - start) : 1;
      const rawTitle = (clip.title || '').trim();
      const segTitle = rawTitle && rawTitle.toLowerCase() !== `segment ${i + 1}` ? ` · ${e(rawTitle)}` : '';
      return `<div class="cn-clip course-clip">
        ${segPoster ? `<img class="cn-preview course-preview" src="${e(segPoster)}" alt="">` : ''}
        <div>
          <div class="k">Segment ${i + 1}${segTitle}</div>
          <strong>${formatRange(clip)}</strong>
          <small class="mu"> · ${clipDurationLabel(clip)}</small>
          ${end !== null ? `<progress aria-label="Segment ${i + 1} playback" max="${durationMax}" value="${Math.max(0, offset)}"></progress>` : ''}
        </div>
        <button data-course-clip="${i}" data-cn-clip="${i}">${offset > 0 ? `Resume · ${root.CourseProgress.formatClock(Math.floor(offset))}` : 'Play segment'}</button>
      </div>`;
    }).join('');

    return `${deck}<div class="cn-keys course-keys mu">Space · Play / pause &nbsp; ← / → · Skip 10s &nbsp; F · Fullscreen</div><div class="cn-clips course-clips">${list}</div>`;
  }

  function highlightSegment(course, lesson, index) {
    document.querySelectorAll('.course-clips button, .cn-clips button').forEach((button, i) => {
      const clip = lesson.clips[i];
      if (!clip) return;
      const start = Number.isFinite(clip.start) ? clip.start : 0;
      const offset = root.CourseProgress.getClipPosition(course.courseId, lesson.id, i, clip) - start;
      button.dataset.restart = String(i === index);
      button.textContent = i === index ? 'Restart segment' : offset > 0 ? `Resume · ${root.CourseProgress.formatClock(Math.floor(offset))}` : 'Play segment';
      button.classList.toggle('cta', i === index);
    });
  }

  function close() {
    sessionToken++;
    if (activeAbort) { activeAbort.abort(); activeAbort = null; }
    cancelPrefetch();
    if (!activeClip) return;
    activeClip.save();
    activeClip.video.pause();
    activeClip.dispose();
    activeClip = null;
  }

  function playClip(course, lesson, index, restart = false) {
    let currentCourse = course;
    let currentLesson = lesson;
    let currentIndex = index;
    let clip = currentLesson.clips[currentIndex];
    if (!clip) return;

    close();
    const myToken = ++sessionToken;
    activeAbort = new AbortController();
    const isCurrent = () => sessionToken === myToken && activeClip?.video === video;

    const getStart = c => (Number.isFinite(c.start) ? c.start : 0);
    const getEnd = c => (Number.isFinite(c.end) ? c.end : null);

    let start = getStart(clip);
    let end = getEnd(clip);
    const initial = restart ? start : root.CourseProgress.getClipPosition(currentCourse.courseId, currentLesson.id, currentIndex, clip);
    const poster = clip.thumbnail || (currentCourse.status === 'published' ? root.CourseRegistry.getClipPoster(currentCourse, currentLesson, currentIndex) : '');
    let sourceInfo = resolveSource(currentCourse, currentLesson, clip);

    const player = document.getElementById('course-player') || document.getElementById('cn-player');
    if (!player) return;

    if (sourceInfo.kind === 'none') {
      player.innerHTML = `<div class="cn-cover course-cover"><h3>No playback media registered for this segment yet.</h3><p class="mu">Add an authorized asset ID in the media registry or switch to a local development file.</p></div>`;
      return;
    }

    if (sourceInfo.kind === 'external') {
      player.innerHTML = `<div class="cn-cover course-cover"><h3>External lecture source</h3><p class="mu">${e(currentLesson.title)} · ${formatRange(clip)}</p><a class="cta" href="${e(urlOk(sourceInfo.url) || '#')}" target="_blank" rel="noopener noreferrer">Open source ↗</a></div>`;
      return;
    }

    if (sourceInfo.hls) {
      player.innerHTML = `<div class="cn-cover course-cover"><h3>HLS adapter not installed</h3><p class="mu">This course defines an HLS source descriptor. Attach an HLS plugin in CoursePlayer to enable streaming.</p></div>`;
      return;
    }

    const metric = {
      courseId: currentCourse.courseId,
      lessonId: currentLesson.id,
      clipIndex: currentIndex,
      assetId: sourceInfo.assetId,
      sourceMode: sourceInfo.kind,
      requestedAt: performance.now(),
      authMs: null,
      metadataMs: null,
      firstFrameMs: null,
      bufferingCount: 0,
      errorCount: 0
    };

    player.innerHTML = `<div class="cn-local course-local" tabindex="-1" role="group" aria-label="Lesson video" aria-keyshortcuts="Space F ArrowLeft ArrowRight">
      <video playsinline preload="metadata" aria-label="${e(currentCourse.title)} lecture"></video>
      <div class="cn-panel course-panel">
        <div class="clip-navigation">
          ${['Segment', 'Lesson', 'Chapter'].map(level => `<div>
            <button data-level="${level}" data-step="-1" aria-label="Previous ${level.toLowerCase()}">‹</button>
            <span></span>
            <button data-level="${level}" data-step="1" aria-label="Next ${level.toLowerCase()}">›</button>
          </div>`).join('')}
        </div>
        <input type="range" class="cn-position course-position" aria-label="Segment position" min="0" max="${end !== null ? Math.max(1, end - start) : 100}" step="0.1" value="0">
        <div class="cn-toolbar course-toolbar">
          <button class="cta cn-toggle course-toggle">Play</button>
          <button class="cn-back course-back" aria-label="Back ten seconds">−10s</button>
          <button class="cn-forward course-forward" aria-label="Forward ten seconds">+10s</button>
          <span class="cn-time course-time"></span>
          <button class="cn-sound course-sound">Mute</button>
          <input type="range" aria-label="Volume" class="cn-volume course-volume" min="0" max="1" step=".05" value="1">
          <select aria-label="Playback speed">${[0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(rate => `<option value="${rate}" ${rate === 1 ? 'selected' : ''}>${rate}×</option>`).join('')}</select>
          <button class="cn-full course-full" aria-label="Toggle fullscreen" title="Fullscreen">⛶</button>
        </div>
        <div role="status"></div>
      </div>
    </div>`;

    const box = player.firstElementChild;
    const find = sel => box.querySelector(sel);
    const video = find('video');
    const position = find('.course-position');
    const volume = find('.course-volume');
    const status = find('[role=status]');
    const toggle = find('.course-toggle');
    const time = find('.course-time');

    if (poster) video.poster = poster;
    box.focus({ preventScroll: true });
    box.addEventListener('click', ev => { if (ev.target.closest('button') && ev.detail) box.focus({ preventScroll: true }); });

    let limit = end;
    let finished = false;
    let loaded = false;
    let lastWrite = 0;
    let renewal = null;
    let slowTimer = null;
    let boundaryTimer = null;

    function remember(isFinished = finished) {
      if (!loaded || !isCurrent() || video.error) return;
      const effectiveLimit = limit ?? video.duration;
      const at = isFinished ? start : Math.max(start, Math.min(effectiveLimit, video.currentTime));
      root.CourseProgress.saveClipPosition(currentCourse.courseId, currentLesson.id, currentIndex, clip, at, isFinished);
      lastWrite = performance.now();
      const row = document.querySelectorAll('.course-clip, .cn-clip')[currentIndex];
      const prog = row?.querySelector('progress');
      if (prog) prog.value = Math.max(0, at - start);
    }

    const disposeOverlay = setupVideoOverlay(box, video);

    function buffering() {
      if (!isCurrent() || video.paused) return;
      metric.bufferingCount++;
      status.textContent = 'Buffering lecture…';
      toggle.textContent = 'Loading…';
      clearTimeout(slowTimer);
      slowTimer = setTimeout(() => {
        if (isCurrent() && !video.paused && video.readyState < 3) {
          unavailable('The lecture stalled. Check your connection and retry.');
        }
      }, 30000);
    }

    const onPlaying = () => {
      if (!isCurrent()) return;
      clearTimeout(slowTimer);
      status.textContent = '';
      if (metric.firstFrameMs === null) {
        metric.firstFrameMs = Math.round(performance.now() - metric.requestedAt);
        recordMetric(metric);
      }
      update();
      scheduleBoundary();
      prefetchNextSegment(currentCourse, currentLesson, currentIndex, sourceInfo.url);
    };
    const onPause = () => {
      clearTimeout(slowTimer);
      clearTimeout(boundaryTimer);
      status.textContent = '';
      remember();
      update();
    };
    const onWaiting = buffering;
    const onSeeked = () => { if (isCurrent()) { remember(); scheduleBoundary(); } };
    const onRateChange = () => { if (isCurrent()) scheduleBoundary(); };

    video.addEventListener('waiting', onWaiting);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('pause', onPause);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('ratechange', onRateChange);

    activeClip = {
      video,
      save: () => remember(finished),
      get courseId() { return currentCourse.courseId; },
      get lessonId() { return currentLesson.id; },
      get index() { return currentIndex; },
      dispose() {
        clearInterval(renewal);
        clearTimeout(slowTimer);
        clearTimeout(boundaryTimer);
        disposeOverlay();
        video.removeEventListener('waiting', onWaiting);
        video.removeEventListener('playing', onPlaying);
        video.removeEventListener('pause', onPause);
        video.removeEventListener('seeked', onSeeked);
        video.removeEventListener('ratechange', onRateChange);
        video.onerror = null;
        video.onloadedmetadata = null;
        video.ontimeupdate = null;
        video.onended = null;
        video.onplay = null;
        video.onvolumechange = null;
        video.removeAttribute('src');
        video.load();
      }
    };

    function scheduleBoundary() {
      clearTimeout(boundaryTimer);
      if (!loaded || finished || video.paused || video.seeking || !isCurrent()) return;
      const effectiveLimit = limit ?? video.duration;
      if (!Number.isFinite(effectiveLimit)) return;
      const remaining = (effectiveLimit - video.currentTime) / video.playbackRate;
      boundaryTimer = setTimeout(() => {
        if (video.paused || video.seeking || !isCurrent()) return;
        if (video.currentTime >= effectiveLimit - 0.015) finish(true);
        else scheduleBoundary();
      }, Math.max(30, remaining * 1000));
    }

    function update() {
      const effectiveLimit = limit ?? (Number.isFinite(video.duration) ? video.duration : start);
      const elapsed = Math.max(0, Math.min(Math.max(0, effectiveLimit - start), video.currentTime - start));
      position.value = elapsed;
      time.textContent = `${root.CourseProgress.formatClock(Math.floor(elapsed))} / ${root.CourseProgress.formatClock(Math.floor(Math.max(0, effectiveLimit - start)))}`;
      toggle.textContent = finished ? 'Replay' : video.paused ? 'Play' : video.readyState < 3 ? 'Loading…' : 'Pause';
    }

    function finish(advance = false) {
      if (finished || !isCurrent()) return;
      clearTimeout(boundaryTimer);
      finished = true;
      remember(true);
      if (advance && switchClip('Segment', 1)) return;
      video.pause();
      if (limit !== null && video.currentTime > limit) video.currentTime = limit;
      update();
      if (advance) {
        root.showCheckpoint?.('Video sequence finished', 'End of course videos', 'Practice and recall are available in each lesson.', box);
      }
    }

    const jumps = box.querySelectorAll('[data-level]');
    function refreshNavigation() {
      const lessonIdx = root.CourseRegistry.getLessonIndex(currentCourse, currentLesson.id);
      const unitNum = root.CourseRegistry.getUnitNumber(currentCourse, currentLesson);
      const current = { Segment: currentIndex + 1, Lesson: lessonIdx + 1, Chapter: unitNum };
      for (const btn of jumps) {
        const level = btn.dataset.level;
        const target = root.CourseNavigation.resolveAdjacentVideo(currentCourse, currentLesson, currentIndex, level, Number(btn.dataset.step));
        btn.disabled = !loaded || !target;
        btn.title = btn.getAttribute('aria-label') + (target ? ` · ${target.lesson.title}` : '');
        btn.parentElement.querySelector('span').textContent = `${level} ${current[level]}`;
      }
    }

    for (const btn of jumps) {
      btn.onclick = () => switchClip(btn.dataset.level, Number(btn.dataset.step));
    }
    refreshNavigation();

    function switchClip(level, direction) {
      const target = root.CourseNavigation.resolveAdjacentVideo(currentCourse, currentLesson, currentIndex, level, direction);
      if (!target || !loaded) return false;
      const previous = currentLesson;
      const prevUnit = root.CourseRegistry.getUnitNumber(currentCourse, previous);
      const nextClip = target.lesson.clips[target.clipIndex];
      const nextSource = resolveSource(currentCourse, target.lesson, nextClip);

      // If switching to a different media file (e.g. extracted clip), perform a clean full reload.
      if (nextSource.url !== sourceInfo.url) {
        if (!finished) remember(false);
        if (previous !== target.lesson) root.CourseEngine.showPlayingLesson(currentCourse, target.lesson);
        playClip(currentCourse, target.lesson, target.clipIndex, false);
        highlightSegment(currentCourse, target.lesson, target.clipIndex);
        return true;
      }

      // Same underlying full-length MP4 — seek instantly inside the attached element!
      clearTimeout(boundaryTimer);
      if (!finished) remember(false);
      currentLesson = target.lesson;
      currentIndex = target.clipIndex;
      clip = nextClip;
      start = getStart(clip);
      end = getEnd(clip);
      if (previous !== currentLesson) root.CourseEngine.showPlayingLesson(currentCourse, currentLesson);
      if (video.duration <= start) {
        unavailable('This video ends before the segment starts');
        return true;
      }
      limit = end !== null ? Math.min(end, video.duration) : video.duration;
      position.max = Math.max(1, limit - start);
      finished = false;
      const nextPoster = clip.thumbnail || (currentCourse.status === 'published' ? root.CourseRegistry.getClipPoster(currentCourse, currentLesson, currentIndex) : '');
      if (nextPoster) video.poster = nextPoster;
      const saved = root.CourseProgress.getClipPosition(currentCourse.courseId, currentLesson.id, currentIndex, clip);
      video.currentTime = saved < limit ? saved : start;
      remember(false);
      highlightSegment(currentCourse, currentLesson, currentIndex);
      refreshNavigation();
      update();
      play();
      const newUnit = root.CourseRegistry.getUnitNumber(currentCourse, currentLesson);
      const unitObj = root.CourseRegistry.getUnitByNumber(currentCourse, newUnit);
      const heading = prevUnit !== newUnit
        ? `Chapter ${newUnit} · ${unitObj?.title || ''}`
        : `Lesson ${target.lessonIndex + 1} · Segment ${currentIndex + 1} of ${currentLesson.clips.length}`;
      root.showCheckpoint?.(heading, currentLesson.title, target.readingSkipped.length ? `Reading only: Lesson ${target.readingSkipped.join(', ')}` : '', box);
      return true;
    }

    function seek(seconds) {
      if (!video.readyState) return;
      const effectiveLimit = limit ?? video.duration;
      finished = false;
      video.currentTime = Math.max(start, Math.min(effectiveLimit, seconds));
      if (seconds >= effectiveLimit) finish(!video.paused);
      else update();
    }

    function play() {
      const effectiveLimit = limit ?? (Number.isFinite(video.duration) ? video.duration : Infinity);
      if (finished || video.currentTime < start || video.currentTime >= effectiveLimit) seek(start);
      status.textContent = '';
      video.play().catch(err => {
        if (isCurrent() && !video.error && err.name !== 'AbortError') status.textContent = 'Press Play to start the segment.';
      });
    }

    function unavailable(message) {
      if (!isCurrent()) return;
      metric.errorCount++;
      recordMetric(metric);
      close();
      box.innerHTML = `<div class="cn-cover course-cover"><h3>${e(message)}</h3><button class="cta">Retry</button></div>`;
      box.querySelector('button').onclick = () => playClip(currentCourse, currentLesson, currentIndex, restart);
    }

    video.onerror = () => unavailable(`Playback failed (media error ${video.error?.code || 'unknown'}). Retry to reconnect.`);
    video.onloadedmetadata = () => {
      if (!isCurrent()) return;
      if (video.duration <= start) return unavailable('This video ends before the segment starts');
      metric.metadataMs = Math.round(performance.now() - metric.requestedAt);
      limit = end !== null ? Math.min(video.duration, end) : video.duration;
      position.max = Math.max(1, limit - start);
      video.currentTime = initial < limit ? initial : start;
      loaded = true;
      refreshNavigation();
      remember(false);
      update();
    };
    video.ontimeupdate = () => {
      if (!isCurrent()) return;
      const effectiveLimit = limit ?? video.duration;
      if (!finished && !video.seeking && !video.paused && Number.isFinite(effectiveLimit) && video.currentTime >= effectiveLimit) finish(true);
      else update();
      if (!video.paused && performance.now() - lastWrite >= 1000) remember(false);
    };
    video.onended = () => finish(true);
    video.onplay = update;
    video.onclick = toggle.onclick = () => { if (video.paused) play(); else video.pause(); };
    find('.course-back').onclick = () => seek(video.currentTime - 10);
    find('.course-forward').onclick = () => seek(video.currentTime + 10);
    position.oninput = () => seek(start + Number(position.value));
    find('select').onchange = ev => { video.playbackRate = Number(ev.target.value); };
    volume.oninput = () => { video.volume = Number(volume.value); video.muted = false; };
    find('.course-sound').onclick = () => {
      if (!video.volume) { video.volume = 1; video.muted = false; }
      else video.muted = !video.muted;
    };
    video.onvolumechange = () => {
      volume.value = video.muted ? 0 : video.volume;
      find('.course-sound').textContent = video.muted || !video.volume ? 'Unmute' : 'Mute';
    };
    find('.course-full').onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await box.requestFullscreen();
      } catch {
        status.textContent = 'Fullscreen is unavailable in this browser.';
      }
    };

    update();

    if (!sourceInfo.requiresAuth) {
      video.src = `${sourceInfo.url}#t=${initial}`;
      play();
      return;
    }

    async function connect(first) {
      const authStart = performance.now();
      try {
        const acct = typeof account !== 'undefined' ? account : root.account;
        const session = await acct.videoSession(sourceInfo.assetId, activeAbort?.signal);
        if (!isCurrent()) return;
        metric.authMs = Math.round(performance.now() - authStart);
        if (!session.ok) {
          return unavailable(
            session.status === 503 ? 'Video hosting is not configured.'
              : session.status === 404 ? 'This video asset is not registered on the server yet.'
              : session.status === 403 ? 'You do not have access to this video asset.'
              : 'Unable to confirm access. Sign in again.'
          );
        }
        if (!first) return;
        renewal = setInterval(() => connect(false), 180000);
        video.src = sourceInfo.url;
        play();
      } catch (err) {
        if (err?.name === 'AbortError') return;
        unavailable('Connection failed. Check your network and retry.');
      }
    }

    status.textContent = 'Connecting to lecture…';
    connect(true);
  }

  // Global keyboard shortcuts resolving the active player dynamically.
  if (typeof document !== 'undefined') {
    document.addEventListener('keydown', event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
      const target = event.target;
      if (target.isContentEditable || target.closest('input,textarea,select,[role=textbox],dialog') || document.querySelector('dialog[open]')) return;
      const player = document.querySelector('#course-player, #cn-player');
      if (!player?.getClientRects().length) return;
      const key = event.key.toLowerCase();
      if (target.closest('button,a,summary') && !player.contains(target)) return;
      if (key === ' ' && target.closest('button') && target.matches(':focus-visible')) return;
      const action = ({ ' ': '.course-toggle,.cn-toggle', f: '.course-full,.cn-full', arrowleft: '.course-back,.cn-back', arrowright: '.course-forward,.cn-forward' })[key];
      if (!action) return;
      const startBtn = player.querySelector('.course-poster button, .cn-poster button');
      if (startBtn && key !== ' ' && key !== 'f') return;
      if (!startBtn && !player.querySelector(action)) return;
      event.preventDefault();
      if (event.repeat && (key === ' ' || key === 'f')) return;
      if (startBtn) {
        startBtn.click();
        if (key === ' ') return;
      }
      player.querySelector(action)?.click();
    });
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => activeClip?.save());
      document.addEventListener('visibilitychange', () => { if (document.hidden) activeClip?.save(); });
    }
  }

  const CoursePlayer = {
    renderSegments,
    highlightSegment,
    resolveSource,
    playClip,
    close,
    getActiveClip: () => activeClip,
    getMetrics: () => [...metricsLog]
  };

  root.CoursePlayer = CoursePlayer;
  if (typeof module !== 'undefined' && module.exports) module.exports = CoursePlayer;
})(typeof globalThis !== 'undefined' ? globalThis : this);
