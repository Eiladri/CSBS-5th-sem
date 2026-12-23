/* Cuts one lesson out of a very long MP4 without touching the file.
   An MP4 carries an index of every frame, and a browser must download all of it before the first
   picture: about 25 MB for a ten-hour lecture. cut() writes a small index for the wanted minutes only.
   The picture and sound bytes stay as they are, and the times stay those of the full lecture. */
const no = why => { throw Object.assign(Error(why),{unsupported:true}); };

function boxes(b, at = 0, stop = b.length) {
  const found = {};
  while (at + 8 <= stop) {
    let size = b.readUInt32BE(at), head = 8;
    const type = b.toString('latin1',at+4,at+8);
    if (size === 1) { size = Number(b.readBigUInt64BE(at+8)); head = 16; }
    if (size === 0) size = stop - at;
    if (size < head || at + size > stop) no('damaged index');
    (found[type] ||= []).push({at,body:at+head,end:at+size});
    at += size;
  }
  return found;
}
// Numbers or lists of them. Lists can hold a million entries, too many to pass one by one.
const u32 = (...parts) => { const n = parts.flat(2), b = Buffer.alloc(n.length*4); n.forEach((x,i) => b.writeUInt32BE(x>>>0,i*4)); return b; };
function box(type, ...parts) {
  const size = parts.reduce((n,p) => n+p.length,8);
  return Buffer.concat([u32(size),Buffer.from(type,'latin1'),...parts],size);
}
// Pairs of numbers such as "this many frames, each this long".
function runs() {
  const list = [];
  return {add(n,v) { if (!n) return; if (list.at(-1)?.[1] === v) list.at(-1)[0] += n; else list.push([n,v]); },
    box(type,flags = 0) { return box(type,u32(flags,list.length),u32(list)); }};
}
// Header boxes come in a 32-bit and a 64-bit form. The length follows two dates.
function times(b, h, gap = 0) {
  const wide = b[h.body] === 1, scale = h.body + (wide?20:12), at = scale + 4 + gap;
  return {scale:b.readUInt32BE(scale),
    set(copy,value) { if (wide) copy.writeBigUInt64BE(BigInt(value),at-h.at); else copy.writeUInt32BE(value,at-h.at); }};
}

function readTrack(b, box, movieScale) {
  const trak = boxes(b,box.body,box.end), mdia = boxes(b,trak.mdia[0].body,trak.mdia[0].end);
  const kind = b.toString('latin1',mdia.hdlr[0].body+8,mdia.hdlr[0].body+12);
  if (kind !== 'vide' && kind !== 'soun') return null; // Subtitles and chapter lists are not needed.
  const minf = boxes(b,mdia.minf[0].body,mdia.minf[0].end), stbl = boxes(b,minf.stbl[0].body,minf.stbl[0].end);
  if (!stbl.stsz || !stbl.stts || !stbl.stsc || !(stbl.stco || stbl.co64)) no('unknown index form');
  const scale = times(b,mdia.mdhd[0]).scale, count = b.readUInt32BE(stbl.stsz[0].body+8);
  // An edit list says how far this track is moved against the others.
  let shift = 0;
  const edts = trak.edts && boxes(b,trak.edts[0].body,trak.edts[0].end), elst = edts?.elst?.[0];
  if (elst) {
    const wide = b[elst.body] === 1, entries = b.readUInt32BE(elst.body+4), step = wide?20:12;
    for (let i=0; i<entries; i++) {
      const p = elst.body + 8 + i*step;
      const length = wide ? Number(b.readBigUInt64BE(p)) : b.readUInt32BE(p);
      const from = wide ? Number(b.readBigInt64BE(p+8)) : b.readInt32BE(p+4);
      if (from === -1 && i < entries-1) shift += Math.round(length*scale/movieScale);
      else if (i === entries-1 && from >= 0 && b.readUInt32BE(p+step-4) === 0x10000) shift -= from;
      else no('edited timeline');
    }
  }
  return {kind,scale,count,shift,trak,mdia,minf,stbl};
}

function readIndex(b) {
  const root = boxes(b).moov?.[0];
  if (!root) no('no index');
  const moov = boxes(b,root.body,root.end);
  if (moov.mvex) no('fragmented file');
  const {scale} = times(b,moov.mvhd[0]);
  const tracks = (moov.trak || []).map(t => readTrack(b,t,scale)).filter(t => t?.count);
  if (!tracks.length || tracks.filter(t => t.kind === 'vide').length > 1) no('no single picture track');
  return {b,mvhd:moov.mvhd[0],scale,tracks};
}

// The frame that is showing at a time given in the track's own units, and when that frame starts.
function frameAt(b, t, time) {
  const {body} = t.stbl.stts[0], entries = b.readUInt32BE(body+4);
  let n = 0, at = 0;
  for (let i=0; i<entries; i++) {
    const many = b.readUInt32BE(body+8+i*8), each = b.readUInt32BE(body+12+i*8);
    if (each && time < at + many*each) { const k = Math.max(0,Math.floor((time-at)/each)); return {n:n+k,at:at+k*each}; }
    n += many; at += many*each;
  }
  return {n:t.count,at};
}
function startOf(b, t, frame) {
  const {body} = t.stbl.stts[0];
  let at = 0;
  for (let i=0, left=frame; left>0; i++) {
    const many = Math.min(left,b.readUInt32BE(body+8+i*8));
    at += many*b.readUInt32BE(body+12+i*8); left -= many;
  }
  return at;
}
function keyBefore(b, t, frame) {
  const stss = t.stbl.stss?.[0];
  if (!stss) return frame;
  let lo = 0, hi = b.readUInt32BE(stss.body+4);
  while (lo < hi) { const mid = (lo+hi)>>1; if (b.readUInt32BE(stss.body+8+mid*4)-1 <= frame) lo = mid+1; else hi = mid; }
  return lo ? b.readUInt32BE(stss.body+4+lo*4)-1 : 0;
}

// Where the wanted frames lie in the file: one [offset, frames] pair for each stored chunk.
function chunksOf(b, t, first, last) {
  const {stsc:[stsc],stsz:[stsz],stco,co64} = t.stbl, where = (stco || co64)[0], wide = !stco;
  const fixed = b.readUInt32BE(stsz.body+4), sizeOf = n => fixed || b.readUInt32BE(stsz.body+12+n*4);
  const total = b.readUInt32BE(where.body+4), groups = b.readUInt32BE(stsc.body+4), chunks = [];
  let n = 0, low = Infinity, high = 0;
  for (let g=0; g<groups && n<last; g++) {
    const p = stsc.body+8+g*12, many = b.readUInt32BE(p+4);
    if (b.readUInt32BE(p+8) !== 1) no('several formats in one track');
    const stop = g+1<groups ? b.readUInt32BE(p+12)-1 : total;
    for (let c=b.readUInt32BE(p)-1; c<stop && n<last; c++, n+=many) {
      if (n + many <= first) continue;
      let at = wide ? Number(b.readBigUInt64BE(where.body+8+c*8)) : b.readUInt32BE(where.body+8+c*4), from = n;
      for (; from<first; from++) at += sizeOf(from);
      const to = Math.min(n+many,last);
      chunks.push([at,to-from]);
      low = Math.min(low,at);
      for (; from<to; from++) at += sizeOf(from);
      high = Math.max(high,at);
    }
  }
  return {chunks,low,high,sizeOf,fixed};
}

function cutTrack(b, t, first, last) {
  const begin = startOf(b,t,first), lead = begin + t.shift;
  /* Frame times are stored as lengths, so to start late the first frame is listed twice: once at zero,
     lasting until the lesson begins, and then at its real time. The clock is then that of the lecture. */
  const twice = lead > 0;
  const stts = runs(), ctts = runs(), read = (name,each) => {
    const {body} = t.stbl[name][0], entries = b.readUInt32BE(body+4);
    for (let i=0, n=0; i<entries && n<last; i++) {
      const many = b.readUInt32BE(body+8+i*8);
      each(Math.min(n+many,last)-Math.max(n,first),b.readUInt32BE(body+12+i*8)); n += many;
    }
  };
  if (twice) stts.add(1,lead);
  let length = twice ? lead : 0;
  read('stts',(n,v) => { if (n > 0) { stts.add(n,v); length += n*v; } });
  const {chunks:stored,low,high,sizeOf,fixed} = chunksOf(b,t,first,last), n = last-first+(twice?1:0);
  // Sound and picture usually alternate in tiny uneven chunks. One chunk per frame is then shorter.
  let chunks = stored, uneven = 0, frame = first;
  stored.forEach(([,many],i) => { if (stored[i-1]?.[1] !== many) uneven++; });
  if (uneven*12+stored.length*4 > n*4) {
    chunks = [];
    for (let [at,many] of stored) while (many--) { chunks.push([at,1]); at += sizeOf(frame++); }
  }
  if (twice) chunks.unshift([chunks[0][0],1]);
  const tables = [b.subarray(t.stbl.stsd[0].at,t.stbl.stsd[0].end),stts.box('stts')];
  if (t.stbl.ctts) {
    if (twice) ctts.add(1,0);
    read('ctts',(n,v) => { if (n > 0) ctts.add(n,v); });
    tables.push(ctts.box('ctts',b.readUInt32BE(t.stbl.ctts[0].body)));
  }
  if (t.stbl.stss) {
    const {body} = t.stbl.stss[0], keys = twice ? [1] : [];
    for (let i=0, all=b.readUInt32BE(body+4); i<all; i++) {
      const key = b.readUInt32BE(body+8+i*4)-1;
      if (key >= last) break;
      if (key >= first) keys.push(key-first+(twice?2:1));
    }
    tables.push(box('stss',u32(0,keys.length),u32(keys)));
  }
  const groups = [];
  chunks.forEach(([,many],i) => { if (groups.at(-1)?.[1] !== many) groups.push([i+1,many,1]); });
  tables.push(box('stsc',u32(0,groups.length),u32(groups)));
  const sizes = Buffer.alloc(fixed ? 0 : n*4);
  if (!fixed) for (let i=0; i<n; i++) sizes.writeUInt32BE(sizeOf(first+Math.max(0,i-(twice?1:0))),i*4);
  tables.push(box('stsz',u32(0,fixed,n),sizes));
  return {t,tables,chunks,low,high,length,edit:twice?0:-lead};
}

/* Returns {head, from, to}: a complete MP4 is head followed by bytes from..to of the original file. */
function cut({b,mvhd,scale,tracks}, start, end) {
  const lead = tracks.find(t => t.kind === 'vide') || tracks[0];
  // A little room on both sides, so rounding never loses the first or last moment.
  const wanted = Math.max(0,start-1)*lead.scale - lead.shift;
  const first = keyBefore(b,lead,Math.min(lead.count-1,frameAt(b,lead,wanted).n));
  const begin = Math.max(0,(startOf(b,lead,first)+lead.shift)/lead.scale);
  const parts = [];
  for (const t of tracks) {
    const a = t === lead ? first : frameAt(b,t,begin*t.scale-t.shift).n;
    const z = Math.min(t.count,frameAt(b,t,(end+1)*t.scale-t.shift).n+1);
    if (z > a) parts.push(cutTrack(b,t,a,z)); // A track may end before the others.
  }
  const low = Math.min(...parts.map(p => p.low)), high = Math.max(...parts.map(p => p.high));
  if (high - low > 0xF0000000) no('part too large');
  const seconds = Math.max(...parts.map(p => (p.length-Math.max(0,p.edit))/p.t.scale));
  const copy = h => Buffer.from(b.subarray(h.at,h.end));
  const build = move => {
    const top = copy(mvhd); times(b,mvhd).set(top,Math.round(seconds*scale));
    return Buffer.concat([box('ftyp',Buffer.from('isom\0\0\x02\0isomiso2mp41','latin1')),box('moov',top,...parts.map(p => {
      const {trak,mdia,minf} = p.t, long = Math.round((p.length-Math.max(0,p.edit))/p.t.scale*scale);
      const tkhd = copy(trak.tkhd[0]), mdhd = copy(mdia.mdhd[0]);
      // A track header holds an ID and a spare number where the others hold only the time scale.
      times(b,trak.tkhd[0],4).set(tkhd,long); times(b,mdia.mdhd[0]).set(mdhd,p.length);
      const inner = Object.entries(minf).filter(([name]) => name !== 'stbl').flatMap(([,list]) => list.map(copy));
      const edits = p.edit > 0 ? [box('edts',box('elst',u32(0,1,long,p.edit,0x10000)))] : [];
      const places = box('stco',u32(0,p.chunks.length),u32(p.chunks.map(([at]) => at-low+move)));
      return box('trak',tkhd,...edits,box('mdia',mdhd,copy(mdia.hdlr[0]),box('minf',...inner,box('stbl',...p.tables,places))));
    })),u32(high-low+8),Buffer.from('mdat')]);
  };
  // The index has the same length whatever the offsets are, so measure it once and then write it.
  const head = build(build(0).length);
  return {head,from:low,to:high-1};
}
module.exports = {readIndex,cut};
