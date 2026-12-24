/* Universal deterministic SVG cover generator for idle lesson players.
   Follows docs/frontend-audit/SVG_THUMBNAIL_SPEC.md (FE-01).
   - Zero network calls, zero external images, zero schema changes.
   - Precedence: approved clip.thumb (e.g. CN JPEGs) wins over generated SVG.
   - Never renders course-level k.source blurbs inside covers. */
(function (global) {
  const DEFAULT_HUE = '#ffb08a';
  const HEX_RE = /^#[0-9a-f]{6}$/i;
  const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/i;

  const escText = v => (typeof global.esc === 'function'
    ? global.esc(v)
    : String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'));

  const safeHue = h => (typeof h === 'string' && HEX_RE.test(h.trim()) ? h.trim() : DEFAULT_HUE);
  const safeId = id => (typeof id === 'string' && ID_RE.test(id) ? id : 'clip');

  function hexMix(hex, bg, alpha) {
    const c = safeHue(hex).slice(1);
    const b = bg.slice(1);
    const mix = i => Math.round(parseInt(c.slice(i, i + 2), 16) * alpha + parseInt(b.slice(i, i + 2), 16) * (1 - alpha));
    return '#' + [0, 2, 4].map(i => mix(i).toString(16).padStart(2, '0')).join('');
  }

  function resolveEducator(k, clip) {
    if (!k || !clip) return '';
    const asset = clip.asset || k.video;
    const m = asset && k.media ? k.media[asset] : null;
    if (!m) return '';
    const src = m.source && Array.isArray(k.sources) ? k.sources.find(s => s.id === m.source) : null;
    const eduId = src?.educator || m.educator;
    const edu = eduId && Array.isArray(k.educators) ? k.educators.find(e => e.id === eduId) : null;
    return edu?.name || '';
  }

  function resolveMotif(subjectCode, title) {
    const code = String(subjectCode || '').toLowerCase();
    const t = String(title || '').toLowerCase();
    if (code === 'se') {
      if (/uml|use[- ]case|class diagram|sequence|crc/.test(t)) return 'se-uml';
      if (/test|coverage|boundary|equivalence|inspect|walkthrough|review/.test(t)) return 'se-test';
      return 'se';
    }
    if (code === 'db') {
      if (/er |entity|relationship|cardinal|schema/.test(t)) return 'db-er';
      if (/b-tree|b\+|index|hash/.test(t)) return 'db-index';
      return 'db';
    }
    if (code === 'cn') {
      if (/osi|tcp|layer|protocol/.test(t)) return 'cn-osi';
      return 'cn';
    }
    if (code === 'ml') {
      if (/tree|forest|decision/.test(t)) return 'ml-tree';
      if (/neural|network|perceptron|deep/.test(t)) return 'ml-nn';
      return 'ml';
    }
    if (code === 'bs') {
      if (/swot|matrix|bcg|portfolio/.test(t)) return 'bs';
      return 'bs-bars';
    }
    if (code === 'erp') return 'erp';
    if (code === 'co') return /court|judic|right|law|fundamental/.test(t) ? 'co-scale' : 'co';
    return 'generic';
  }

  function motifShapes(key, hue) {
    switch (key) {
      case 'se':
        return `<rect x="0" y="10" width="120" height="44" rx="10" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <line x1="20" y1="32" x2="96" y2="32" stroke="${hue}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          <path d="M60 54v26h85v16" stroke="${hue}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <rect x="85" y="96" width="120" height="44" rx="10" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M108 118l10 10 20-20" stroke="${hue}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M145 140v28H60v16" stroke="${hue}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <rect x="0" y="184" width="132" height="42" rx="10" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="24" cy="205" r="5" fill="${hue}"/>
          <line x1="40" y1="205" x2="112" y2="205" stroke="${hue}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
      case 'se-uml':
        return `<rect x="10" y="18" width="102" height="84" rx="8" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <line x1="10" y1="44" x2="112" y2="44" stroke="${hue}" stroke-width="2"/>
          <line x1="10" y1="72" x2="112" y2="72" stroke="${hue}" stroke-width="1.8" opacity=".6"/>
          <rect x="118" y="118" width="96" height="82" rx="8" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <line x1="118" y1="144" x2="214" y2="144" stroke="${hue}" stroke-width="2"/>
          <path d="M112 60h54v58" stroke="${hue}" stroke-width="2.2" stroke-dasharray="6 5" fill="none"/>
          <circle cx="166" cy="118" r="4" fill="${hue}"/>`;
      case 'se-test':
        return `<circle cx="110" cy="115" r="88" stroke="${hue}" stroke-width="2" fill="none" opacity=".55"/>
          <circle cx="110" cy="115" r="60" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="110" cy="115" r="32" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M94 115l12 12 24-26" stroke="${hue}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="192" cy="52" r="5" fill="${hue}"/>
          <circle cx="32" cy="178" r="4" fill="${hue}" opacity=".7"/>`;
      case 'db':
        return `<ellipse cx="64" cy="44" rx="46" ry="18" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M18 44v112c0 10 21 18 46 18s46-8 46-18V44" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M18 82c0 10 21 18 46 18s46-8 46-18" stroke="${hue}" stroke-width="2" fill="none" opacity=".75"/>
          <path d="M18 120c0 10 21 18 46 18s46-8 46-18" stroke="${hue}" stroke-width="2" fill="none" opacity=".75"/>
          <rect x="130" y="54" width="84" height="104" rx="8" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <line x1="130" y1="84" x2="214" y2="84" stroke="${hue}" stroke-width="2"/>
          <line x1="130" y1="118" x2="214" y2="118" stroke="${hue}" stroke-width="1.5" opacity=".6"/>
          <line x1="172" y1="84" x2="172" y2="158" stroke="${hue}" stroke-width="1.5" opacity=".6"/>`;
      case 'db-er':
        return `<rect x="4" y="42" width="76" height="44" rx="6" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <rect x="142" y="132" width="76" height="44" rx="6" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <polygon points="111,80 144,108 111,136 78,108" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <line x1="80" y1="64" x2="96" y2="94" stroke="${hue}" stroke-width="2.2"/>
          <line x1="126" y1="122" x2="142" y2="154" stroke="${hue}" stroke-width="2.2"/>
          <circle cx="42" cy="148" r="18" stroke="${hue}" stroke-width="2" fill="none" opacity=".7"/>
          <line x1="42" y1="86" x2="42" y2="130" stroke="${hue}" stroke-width="1.8" opacity=".6"/>`;
      case 'db-index':
        return `<rect x="74" y="20" width="72" height="32" rx="6" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <rect x="8" y="106" width="58" height="30" rx="6" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <rect x="81" y="106" width="58" height="30" rx="6" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <rect x="154" y="106" width="58" height="30" rx="6" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <path d="M96 52L37 106M110 52v54M124 52l59 54" stroke="${hue}" stroke-width="2" fill="none"/>
          <line x1="66" y1="121" x2="81" y2="121" stroke="${hue}" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="139" y1="121" x2="154" y2="121" stroke="${hue}" stroke-width="2" stroke-dasharray="4 3"/>
          <rect x="28" y="176" width="164" height="24" rx="5" stroke="${hue}" stroke-width="1.8" fill="none" opacity=".65"/>`;
      case 'cn':
        return `<circle cx="110" cy="40" r="18" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="38" cy="122" r="18" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="182" cy="122" r="18" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="110" cy="196" r="18" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M96 52L52 108M124 52l44 56M52 136l44 48M168 136l-44 48M56 122h108" stroke="${hue}" stroke-width="2" opacity=".75"/>
          <circle cx="110" cy="122" r="5" fill="${hue}"/>
          <circle cx="74" cy="80" r="4" fill="${hue}"/>
          <circle cx="146" cy="160" r="4" fill="${hue}"/>`;
      case 'cn-osi':
        return [0, 1, 2, 3, 4, 5, 6].map(i =>
          `<rect x="${18 + (i % 2) * 8}" y="${16 + i * 30}" width="176" height="20" rx="5" stroke="${hue}" stroke-width="2" fill="none" opacity="${(0.45 + i * 0.08).toFixed(2)}"/>`
        ).join('');
      case 'ml':
        return `<path d="M22 20v182h186" stroke="${hue}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
          <path d="M34 186C74 176 96 76 196 42" stroke="${hue}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <circle cx="58" cy="156" r="6" fill="${hue}"/>
          <circle cx="84" cy="168" r="5" fill="${hue}" opacity=".8"/>
          <circle cx="72" cy="128" r="5" fill="${hue}"/>
          <circle cx="138" cy="94" r="6" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="164" cy="68" r="5" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="172" cy="112" r="5" stroke="${hue}" stroke-width="2.5" fill="none"/>`;
      case 'ml-tree':
        return `<circle cx="110" cy="34" r="16" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="56" cy="112" r="15" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="164" cy="112" r="15" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="28" cy="186" r="12" fill="${hue}" opacity=".75"/>
          <circle cx="84" cy="186" r="12" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <circle cx="192" cy="186" r="12" fill="${hue}" opacity=".75"/>
          <path d="M100 48L66 99M120 48l34 51M49 126L33 175M63 126l16 49M170 126l17 49" stroke="${hue}" stroke-width="2.2" fill="none"/>`;
      case 'ml-nn':
        return [0, 1, 2].map(r => `<circle cx="32" cy="${50 + r * 64}" r="14" stroke="${hue}" stroke-width="2.3" fill="none"/>`).join('') +
          [0, 1, 2, 3].map(r => `<circle cx="110" cy="${26 + r * 54}" r="13" stroke="${hue}" stroke-width="2.3" fill="none"/>`).join('') +
          [0, 1].map(r => `<circle cx="188" cy="${82 + r * 64}" r="14" fill="${hue}" opacity=".75"/>`).join('') +
          `<path d="M46 50l51-24M46 114l51-34M46 178l51-44M123 26l51 56M123 80l51 2M123 134l51 12M123 188l51-42" stroke="${hue}" stroke-width="1.4" opacity=".55"/>`;
      case 'bs':
        return `<rect x="20" y="24" width="180" height="180" rx="10" stroke="${hue}" stroke-width="2.2" fill="none"/>
          <line x1="110" y1="24" x2="110" y2="204" stroke="${hue}" stroke-width="1.8" opacity=".65"/>
          <line x1="20" y1="114" x2="200" y2="114" stroke="${hue}" stroke-width="1.8" opacity=".65"/>
          <path d="M46 176L172 54m-28 0h28v28" stroke="${hue}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="64" cy="68" r="12" stroke="${hue}" stroke-width="2" fill="none" opacity=".7"/>`;
      case 'bs-bars':
        return `<rect x="24" y="138" width="32" height="62" rx="6" stroke="${hue}" stroke-width="2.4" fill="none"/>
          <rect x="74" y="102" width="32" height="98" rx="6" stroke="${hue}" stroke-width="2.4" fill="none"/>
          <rect x="124" y="64" width="32" height="136" rx="6" stroke="${hue}" stroke-width="2.4" fill="none"/>
          <rect x="174" y="34" width="32" height="166" rx="6" stroke="${hue}" stroke-width="2.4" fill="none" opacity=".85"/>
          <path d="M24 114L190 18" stroke="${hue}" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/>`;
      case 'erp':
        return `<rect x="8" y="34" width="54" height="44" rx="8" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <rect x="84" y="88" width="54" height="44" rx="8" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <rect x="160" y="142" width="54" height="44" rx="8" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <path d="M62 56h49v32M138 110h49v32" stroke="${hue}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <circle cx="187" cy="56" r="18" stroke="${hue}" stroke-width="2" fill="none" opacity=".65"/>
          <circle cx="35" cy="164" r="18" stroke="${hue}" stroke-width="2" fill="none" opacity=".65"/>`;
      case 'co':
        return `<rect x="44" y="24" width="132" height="176" rx="10" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <line x1="68" y1="62" x2="152" y2="62" stroke="${hue}" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="68" y1="88" x2="152" y2="88" stroke="${hue}" stroke-width="1.8" opacity=".65" stroke-linecap="round"/>
          <line x1="68" y1="112" x2="132" y2="112" stroke="${hue}" stroke-width="1.8" opacity=".65" stroke-linecap="round"/>
          <circle cx="110" cy="160" r="18" stroke="${hue}" stroke-width="2.4" fill="none"/>
          <circle cx="110" cy="160" r="5" fill="${hue}"/>
          <line x1="18" y1="36" x2="18" y2="188" stroke="${hue}" stroke-width="3" opacity=".55"/>
          <line x1="202" y1="36" x2="202" y2="188" stroke="${hue}" stroke-width="3" opacity=".55"/>`;
      case 'co-scale':
        return `<line x1="110" y1="30" x2="110" y2="196" stroke="${hue}" stroke-width="3"/>
          <line x1="42" y1="68" x2="178" y2="68" stroke="${hue}" stroke-width="3" stroke-linecap="round"/>
          <path d="M42 68l-20 52h40zM178 68l-20 52h40z" stroke="${hue}" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
          <line x1="72" y1="196" x2="148" y2="196" stroke="${hue}" stroke-width="3" stroke-linecap="round"/>`;
      default:
        return `<circle cx="110" cy="112" r="72" stroke="${hue}" stroke-width="2.5" fill="none"/>
          <circle cx="110" cy="112" r="44" stroke="${hue}" stroke-width="1.8" fill="none" opacity=".6"/>
          <circle cx="182" cy="112" r="6" fill="${hue}"/>
          <circle cx="38" cy="112" r="5" fill="${hue}" opacity=".7"/>`;
    }
  }

  function wrapTitle(rawTitle) {
    const clean = String(rawTitle ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return { lines: ['Untitled segment'], fontSize: 36, full: 'Untitled segment' };
    const maxWidth = 480;
    const words = clean.split(' ');
    const trySize = size => {
      const charW = size * 0.54;
      const lines = [];
      let cur = '';
      for (const word of words) {
        const candidate = cur ? cur + ' ' + word : word;
        if (candidate.length * charW <= maxWidth) {
          cur = candidate;
        } else {
          if (cur) lines.push(cur);
          cur = word;
        }
      }
      if (cur) lines.push(cur);
      const fits = lines.length <= 3 && lines.every(l => l.length * charW <= maxWidth);
      return { lines, fits, fontSize: size };
    };
    for (const sz of [36, 32, 28, 25]) {
      const res = trySize(sz);
      if (res.fits) return { lines: res.lines, fontSize: sz, full: clean };
    }
    const fallback = trySize(25);
    const maxChars = Math.floor(maxWidth / (25 * 0.54));
    const clamped = fallback.lines.slice(0, 3);
    if (fallback.lines.length > 3 || clamped[2]?.length > maxChars) {
      const last = clamped[2] || clamped[clamped.length - 1] || '';
      clamped[clamped.length - 1] = last.slice(0, Math.max(1, maxChars - 1)).trimEnd() + '…';
    }
    return { lines: clamped, fontSize: 25, full: clean };
  }

  function durationText(clip) {
    if (!clip) return '';
    if (Number.isFinite(clip.end) && Number.isFinite(clip.start) && clip.end > clip.start) {
      const s = Math.floor(clip.end - clip.start);
      if (typeof global.clockTime === 'function') return global.clockTime(s);
      const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
      return h ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
    }
    return clip.fullVideo ? 'Full video' : '';
  }

  function segmentCover(k, lesson, clip, index = 0, state = {}, opts = {}) {
    const code = k?.subject || '';
    const subjName = (typeof global.S !== 'undefined' && global.S[code]?.[0]) || k?.title || code || 'Course';
    const rawHue = (typeof global.S !== 'undefined' && global.S[code]?.[2]) || DEFAULT_HUE;
    const hue = safeHue(rawHue);
    const id = safeId(clip?.id || `${code.toLowerCase()}-${index}`);
    const titleRaw = (clip?.title && clip.title.trim()) || (lesson?.title && lesson.title.trim()) || `${subjName} Segment ${index + 1}`;
    const motifKey = resolveMotif(code, titleRaw);

    if (opts.mini) {
      return `<svg class="course-motif-chip" viewBox="0 0 220 220" width="28" height="28" aria-hidden="true">${motifShapes(motifKey, hue)}</svg>`;
    }

    const dur = durationText(clip);
    const chapterNum = lesson?.unit;
    const kicker = `${String(subjName).toUpperCase()}${chapterNum ? ' · CHAPTER ' + chapterNum : ''}`;
    const wrapped = wrapTitle(titleRaw);
    const lineH = Math.round(wrapped.fontSize * 1.18);
    const blockH = wrapped.lines.length * lineH;
    const startY = Math.round(212 - blockH / 2 + wrapped.fontSize * 0.35);
    const bgTop = '#0d1219';
    const bgBot = hexMix(hue, bgTop, 0.14);
    const verb = state?.verb === 'resume' ? (state.atLabel ? `Resume at ${state.atLabel}` : 'Resume') : state?.verb === 'replay' ? 'Replay' : 'Start';
    const desc = `${subjName} segment ${index + 1}${dur ? ', ' + dur : ''} (${verb})`;
    const titleId = `cov-t-${id}`;
    const descId = `cov-d-${id}`;

    const tspans = wrapped.lines.map((line, i) =>
      `<tspan x="56" dy="${i === 0 ? 0 : lineH}">${escText(line)}</tspan>`
    ).join('');

    return `<svg class="course-cover-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="${titleId} ${descId}">
      <title id="${titleId}">${escText(wrapped.full)}</title>
      <desc id="${descId}">${escText(desc)}</desc>
      <defs>
        <linearGradient id="cov-g-${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBot}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#cov-g-${id})"/>
      <rect width="800" height="4" fill="${hue}"/>
      <g transform="translate(500,104) scale(1.25)" opacity="0.11" aria-hidden="true">${motifShapes(motifKey, hue)}</g>
      <g transform="translate(534,116) scale(0.95)" opacity="0.72" aria-hidden="true">${motifShapes(motifKey, hue)}</g>
      <text x="56" y="78" fill="#9aa7b8" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="600" letter-spacing="1.6">${escText(kicker)}</text>
      <text x="56" y="${startY}" fill="#f1f5f9" font-family="Inter,system-ui,sans-serif" font-size="${wrapped.fontSize}" font-weight="600" letter-spacing="-0.6">${tspans}</text>
      ${dur ? `<text x="56" y="346" fill="#9aa7b8" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="15" font-weight="500">Segment ${index + 1} · ${escText(dur)}</text>` : `<text x="56" y="346" fill="#9aa7b8" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="15" font-weight="500">Segment ${index + 1}</text>`}
    </svg>`;
  }

  function coverMetaRow(k, clip, opts = {}) {
    const edu = resolveEducator(k, clip);
    const hasEnd = Number.isFinite(clip?.end) && Number.isFinite(clip?.start);
    const from = clip?.sourceStart ?? clip?.start ?? 0;
    const fmt = s => (typeof global.clockTime === 'function' ? global.clockTime(Math.floor(s)) : `${Math.floor(s)}s`);
    const range = hasEnd ? `Source ${fmt(from)} – ${fmt(clip.sourceEnd ?? from + (clip.end - clip.start))}` : (clip?.fullVideo ? 'Full video' : '');
    const leftParts = [edu, range].filter(Boolean).map(escText).join(' · ');
    const keys = opts.showKeys === false ? '' : '<span class="course-keys-hint">Space play · ←/→ 10s · F fullscreen</span>';
    if (!leftParts && !keys) return '';
    return `<div class="course-cover-meta-row"><span class="mu">${leftParts || ''}</span>${keys}</div>`;
  }

  global.resolveEducator = resolveEducator;
  global.segmentCover = segmentCover;
  global.coverMetaRow = coverMetaRow;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { segmentCover, coverMetaRow, resolveEducator, wrapTitle, resolveMotif, safeHue };
  }
})(typeof window !== 'undefined' ? window : globalThis);
