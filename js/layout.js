// Keep controls mounted when paging, including answers, notes and checkboxes.
const collectionPages=new Map();
function pageCards(list,key,size=6,reset=false){
 const cards=Array.from(list.children);
 list.classList.add('card-set');
 if(list.previousElementSibling?.classList.contains('card-pages'))list.previousElementSibling.remove();
 if(reset)collectionPages.delete(key);
 if(matchMedia('(max-width: 660px)').matches)size=Math.min(3,size);
 if(cards.length<=size)return;
 const pages=Math.ceil(cards.length/size);
 const controls=document.createElement('div');
 controls.className='card-pages';
 controls.innerHTML='<span aria-live="polite"></span><button type="button" aria-label="Previous page">←</button><select aria-label="Choose page"></select><button type="button" aria-label="Next page">→</button>';
 const [count,prev,select,next]=controls.children;
 for(let i=0;i<pages;i++)select.add(new Option((i+1)+' / '+pages,i));
 function show(index){
  index=Math.max(0,Math.min(pages-1,index));
  const start=index*size;
  cards.forEach((card,i)=>card.hidden=i<start||i>=start+size);
  count.textContent=(start+1)+'–'+Math.min(start+size,cards.length)+' of '+cards.length;
  select.value=index;
  prev.disabled=index===0;
  next.disabled=index===pages-1;
  collectionPages.set(key,index);
 }
 prev.onclick=()=>show(+select.value-1);
 next.onclick=()=>show(+select.value+1);
 select.onchange=()=>show(+select.value);
 list.before(controls);
 show(collectionPages.get(key)||0);
}

function groupCards(items,classes=''){
 if(!items.length)return;
 const group=document.createElement('div');
 group.className='card-set '+classes;
 items[0].before(group);
 group.append(...items);
 return group;
}

function foldItems(items,title,key){
 if(!items.length)return;
 const panel=document.createElement('details'),summary=document.createElement('summary');
 panel.className='compact-fold';
 panel.dataset.d=route+'/'+key;
 panel.open=open.has(panel.dataset.d);
 summary.textContent=title;
 items[0].before(panel);
 panel.append(summary,...items);
}

function layoutPage(main,page){
 main.dataset.page=page;
 if(page==='bank'&&$('#list'))pageCards($('#list'),'bank',9);
 groupCards(main.querySelectorAll('.dsa-step'),'study-steps');
 if(page==='labs'){
  main.querySelectorAll('.glass').forEach((panel,i)=>{
   const checks=panel.querySelectorAll(':scope > .ck');
   foldItems(checks,'Checklist ('+checks.length+')','lab/'+i);
  });
 }
 if(page!=='subjects')return;
 const content=main.querySelector('.subject-content');
 if(!content){
  const labs=main.querySelector('.lab-topics');
  if(labs)pageCards(labs,route);
  return;
 }
 content.querySelectorAll('.subject-section').forEach((section,i)=>{
  const items=section.querySelectorAll(':scope > .subject-item');
  if(items.length<2)return;
  const group=groupCards(items,'check-cards');
  pageCards(group,route+'/section/'+i,6);
  if(group.querySelector('[data-subject-field=lecture]')){
   foldItems(Array.from(section.children).filter(el=>el.matches('.card-pages,.card-set')),
    'Track '+items.length+' chapters','collection/'+i);
  }
 });
 content.querySelectorAll('.path-unit').forEach((unit,i)=>{
  const steps=unit.querySelector('.path-steps');
  if(steps?.querySelector('.path-step'))pageCards(steps,route+'/unit/'+i,4);
  if(steps?.querySelector('.course-lesson-row,.cn-lesson-row'))groupCards(steps.querySelectorAll('.course-lesson-row,.cn-lesson-row'),'lesson-cards');
 });
 for(const section of content.querySelectorAll('section,.course-curriculum,.cn-course-list')){
  groupCards(section.querySelectorAll(':scope > .path-unit'),'chapter-cards');
  const rows=section.querySelectorAll(':scope > .course-lesson-row,:scope > .cn-lesson-row');
  if(rows.length>=2)pageCards(groupCards(rows,'lesson-cards'),route+'/rows/'+section.querySelector('h3')?.textContent,6);
 }
 const test=content.querySelector('#course-test-form,#cn-test-form');
 if(test)groupCards(test.querySelectorAll('.course-question-card,.cn-question-card'),'test-cards');
 content.querySelectorAll('#course-mock-form section,#cn-mock-form section').forEach(section=>{
  groupCards(section.querySelectorAll('.course-question-card,.cn-question-card'),'test-cards');
 });
 content.querySelectorAll('section').forEach((section,i)=>{
  const checks=section.querySelectorAll(':scope > label.ck:has([data-k=lab])');
  if(checks.length)foldItems(checks,'Lab checklist ('+checks.length+')','lab/'+i);
 });
 const library=content.querySelector('.library-mini-grid');
 if(library)foldItems([library],'Browse chapter files','chapters');
 const deck=content.querySelector('.course-deck,.cn-deck');
 if(deck){
  const clips=content.querySelector('.course-clips,.cn-clips');
  if(clips)groupCards([deck,clips],'video-layout');
 }
}
