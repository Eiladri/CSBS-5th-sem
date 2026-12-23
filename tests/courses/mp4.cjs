/* Lessons cut from a long MP4, compared frame by frame with the original:  node tests/courses/mp4.cjs
   frames.mp4 holds H.264 with reordered frames and AAC, as a real lecture does. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{readIndex,cut}=require('../../api/_lib/mp4.js');
// A separate reader, so a mistake in mp4.js cannot hide itself.
function read(file){
 const kids=(a,z)=>{const list=[];while(a<z){const n=file.readUInt32BE(a);assert.ok(n>=8&&a+n<=z,'box sizes');list.push([file.toString('latin1',a+4,a+8),a+8,a+n]);a+=n}return list};
 const dig=(from,...names)=>names.reduce((b,n)=>b&&kids(b[1],b[2]).find(x=>x[0]===n),from),root=['',0,file.length],n=p=>file.readUInt32BE(p);
 const moov=dig(root,'moov'),movie=dig(moov,'mvhd');
 return {seconds:n(movie[1]+16)/n(movie[1]+12),moov,tracks:kids(moov[1],moov[2]).filter(b=>b[0]==='trak').map(t=>{
  const s=dig(t,'mdia','minf','stbl'),head=dig(t,'mdia','mdhd'),scale=n(head[1]+12),get=x=>dig(s,x)?.[1];
  const spread=p=>{const out=[];if(p)for(let i=0;i<n(p+4);i++)for(let j=0;j<n(p+8+i*8);j++)out.push(n(p+12+i*8));return out};
  const lengths=spread(get('stts')),delays=spread(get('ctts')),count=n(get('stsz')+8),chunks=get('stco'),groups=get('stsc'),frames=[];
  const elst=dig(t,'edts','elst'),edit=elst?n(elst[1]+12):0;assert.equal(lengths.length,count);
  let clock=0,i=0;
  for(let c=1,g=0;c<=n(chunks+4);c++){
   if(g+1<n(groups+4)&&n(groups+8+(g+1)*12)===c)g++;
   let at=n(chunks+4+c*4);
   for(let j=0;j<n(groups+12+g*12);j++,i++){const size=n(get('stsz')+12+i*4);frames.push([(clock+(delays[i]||0)-edit)/scale,file.toString('base64',at,at+size)]);clock+=lengths[i];at+=size}
  }
  assert.equal(i,count);
  const keys=get('stss');return {frames,keys:keys?Array.from({length:n(keys+4)},(_,i)=>n(keys+8+i*4)-1):null};
 })};
}
const original=fs.readFileSync(path.join(__dirname,'../fixtures/frames.mp4')),before=read(original);
const lesson=(from,to)=>{const c=cut(readIndex(original),from,to);return Buffer.concat([c.head,original.subarray(c.from,c.to+1)])};
let n=0;const ok=(name,fn)=>{fn();n++;console.log('  ok  '+name)};
for(const [from,to] of [[0,10],[1,4],[33,41],[60,90],[80,500]])ok(`${from}-${to} s: same frames, same sound, same times`,()=>{
 const after=read(lesson(from,to));assert.equal(after.tracks.length,2);
 after.tracks.forEach((t,k)=>{
  const real=before.tracks[k].frames,frames=t.frames.slice(),late=from>=30; // Then the first frame is listed twice.
  if(late){assert.ok(frames[0][0]<=.2,'the clock starts at zero');assert.equal(frames[0][1],frames[1][1]);frames.shift()}
  const first=real.findIndex(f=>Math.abs(f[0]-frames[0][0])<1e-3&&f[1]===frames[0][1]);assert.ok(first>=0);
  frames.forEach((f,i)=>{assert.equal(f[1],real[first+i][1]);assert.ok(Math.abs(f[0]-real[first+i][0])<1e-3)});
  assert.ok(frames[0][0]<=from+.1,'starts in time');assert.ok(Math.max(...frames.map(f=>f[0]))>=Math.min(to,89.7),'ends in time');
  if(t.keys){assert.equal(t.keys[0],0);if(late)assert.equal(t.keys[1],1);
   assert.deepEqual(t.keys.slice(late?1:0).map(i=>i-(late?1:0)+first),before.tracks[k].keys.filter(i=>i>=first&&i<first+frames.length))}
 });
 assert.ok(Math.abs(after.seconds-Math.min(to+1,90))<.5,'length '+after.seconds);
});
ok('the index holds only the lesson',()=>assert.ok(cut(readIndex(original),33,41).head.length<(before.moov[2]-before.moov[1])/3));
ok('a ten-hour index is read and cut, however many frames it has',()=>{
 const u=(...x)=>{const b=Buffer.alloc(x.length*4);x.forEach((v,i)=>b.writeUInt32BE(v,i*4));return b},box=(t,...p)=>{const b=Buffer.concat(p);return Buffer.concat([u(b.length+8),Buffer.from(t),b])};
 const frames=30*36000,each=Buffer.alloc(frames*4),where=Buffer.alloc(frames*4),delay=Buffer.alloc(frames*8);
 for(let i=0;i<frames;i++){each.writeUInt32BE(1000+i%7,i*4);where.writeUInt32BE(48+i*1100,i*4);delay.writeUInt32BE(1,i*8);delay.writeUInt32BE(i%3,i*8+4)}
 const stbl=box('stbl',box('stsd',u(0,0)),box('stts',u(0,1,frames,1)),box('ctts',u(0,frames),delay),box('stsc',u(0,1,1,1,1)),box('stsz',u(0,0,frames),each),box('stco',u(0,frames),where));
 const moov=box('moov',box('mvhd',u(0,0,0,1000,36e6)),box('trak',box('tkhd',u(0,0,0,1,0,36e6)),box('mdia',box('mdhd',u(0,0,0,30,frames)),box('hdlr',u(0,0),Buffer.from('vide')),box('minf',stbl))));
 for(const [a,b] of [[20710,24844],[0,36000]]){const c=cut(readIndex(moov),a,b);assert.equal(c.head.length<moov.length/8,a>0);assert.equal((c.from-48)%1100,0)}
});
ok('damaged and unusual files are refused, never served wrongly',()=>{
 const moov=Buffer.from(original.subarray(before.moov[1]-8,before.moov[2])),bad=change=>{const b=Buffer.from(moov);change(b);return b};
 for(const b of [Buffer.alloc(0),moov.subarray(0,200),bad(b=>b.write('mvex',b.indexOf('udta')<0?b.lastIndexOf('trak'):b.indexOf('udta'))),bad(b=>b.write('xxxx',b.indexOf('stsc')))])assert.throws(()=>cut(readIndex(b),0,10));
});
console.log('PASS: '+n+' lesson cutting checks');
