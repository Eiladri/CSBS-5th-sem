/* Stand-in for the Supabase SDK, used only by tests/preview.cjs and the browser test.
   index.html never loads it. It follows the same rules as supabase/migrations. */
(() => {
 const people={
  owner:{label:'You · creator',user:{id:'owner',email:'owner@example.test',user_metadata:{name:'Course Owner'}}},
  asha:{label:'Asha · student, part-way through',user:{id:'asha',email:'asha@example.test',user_metadata:{name:'Asha Sen'}}},
  rohan:{label:'Rohan · student, first visit',user:{id:'rohan',email:'rohan@example.test',user_metadata:{name:'Rohan Das'}}},
  guest:{label:'Not invited',user:{id:'guest',email:'guest@example.test',user_metadata:{name:'Guest'}}}
 };
 const ago=n=>new Date(Date.now()+198e5-n*864e5).toISOString().slice(0,10);
 const lesson=n=>({completed:true,completedDate:ago(n)});
 const store='mission9.preview';
 let db;
 try{db=JSON.parse(localStorage.getItem(store))}catch{}
 const seed=()=>({
  members:[{email:'owner@example.test',role:'owner',added_at:ago(9)},{email:'asha@example.test',role:'student',added_at:ago(8)},{email:'rohan@example.test',role:'student',added_at:ago(1)}],
  rows:{asha:{updated_at:new Date(Date.now()-36e5).toISOString(),revision:4,state:{profile:{name:'Asha Sen',college:'Sample College',target:'9+',completed:true},
   days:{[ago(4)]:true,[ago(3)]:true,[ago(1)]:true},
   subjects:{CN:{courseV2:{lessons:Object.fromEntries(courseOf('CN').lessons.slice(0,4).map((l,i)=>[l.id,lesson(4-i)])),tests:{1:{score:12}}}},
    DB:{lecture:{ch1:true},completed:{ch1:ago(3)}},BS:{lecture:Object.fromEntries(RAW.flatMap((d,i)=>d.map(([c],j)=>c==='BS'?'d'+i+'-'+j:0)).filter(Boolean).slice(0,2).map(id=>[id,true]))}},
   learning:{}}}},
  joined:['asha'],session:null
 });
 // Seeding needs the course data, which loads before the SDK.
 if(!db)db=seed();
 const persist=()=>{try{localStorage.setItem(store,JSON.stringify(db))}catch{}};
 let callback=()=>{};
 const me=()=>people[db.session]?.user,role=()=>db.members.find(m=>m.email===me()?.email)?.role;
 const session=()=>me()?{user:me(),access_token:'preview.'+db.session}:null;
 const denied={data:null,error:{code:'42501',message:'permission denied'}};
 window.mock={db,offline:false,switch(id){db.session=id;if(id&&!db.joined.includes(id))db.joined.push(id);persist();callback(id?'SIGNED_IN':'SIGNED_OUT',session())}};
 function choose(){
  const d=document.createElement('dialog');
  d.innerHTML='<h3>Sample accounts</h3><p class="mu">Google sign-in is replaced in this preview. Nothing reaches the real database.</p><div style="display:grid;gap:8px">'+Object.entries(people).map(([id,p])=>'<button data-mock="'+id+'">'+p.label+'</button>').join('')+'</div>';
  document.body.append(d);d.showModal();
  d.onclick=e=>{const id=e.target.dataset?.mock;if(id){d.remove();mock.switch(id)}};
  d.onclose=()=>{d.remove();document.getElementById('auth-login').disabled=false};
 }
 function table(name){
  let action='select',payload,filters={};
  const run=async()=>{
   if(mock.offline)return {data:null,error:{message:'offline'}};
   const r=role(),uid=me()?.id;
   if(name==='mission9_members'){
    if(action==='insert'){
     if(r!=='owner')return denied;
     if(db.members.some(m=>m.email===payload.email))return {data:null,error:{code:'23505'}};
     db.members.push({email:payload.email,role:'student',added_at:new Date().toISOString()});persist();return {data:null,error:null};
    }
    const seen=db.members.filter(m=>(r==='owner'||r&&m.email===me().email)&&(!filters.email||m.email===filters.email));
    if(action==='delete'){
     const gone=r==='owner'?seen.filter(m=>m.role==='student'):[];
     db.members=db.members.filter(m=>!gone.includes(m));persist();return {data:gone,error:null};
    }
    return {data:seen,error:null};
   }
   if(!r)return action==='insert'?denied:{data:[],error:null};
   if(action==='insert'){
    if(payload.user_id!==uid)return denied;
    if(db.rows[uid])return {data:null,error:{code:'23505'}};
    db.rows[uid]={state:payload.state,revision:payload.revision,updated_at:new Date().toISOString()};persist();return {data:null,error:null};
   }
   const row=filters.user_id===uid?db.rows[uid]:null;
   if(!row||filters.revision!==undefined&&filters.revision!==row.revision)return {data:[],error:null};
   if(action==='update'){Object.assign(row,JSON.parse(JSON.stringify(payload)),{updated_at:new Date().toISOString()});persist()}
   return {data:[JSON.parse(JSON.stringify(row))],error:null};
  };
  const q={select(){return q},eq(k,v){filters[k]=v;return q},insert(v){action='insert';payload=v;return q},update(v){action='update';payload=v;return q},delete(){action='delete';return q},
   maybeSingle:async()=>{const r=await run();return {...r,data:r.data?.[0]??null}},then(a,b){return run().then(a,b)}};
  return q;
 }
 window.supabase={createClient:()=>({
  auth:{onAuthStateChange(cb){callback=cb;setTimeout(()=>cb('INITIAL_SESSION',session()),0)},getUser:async()=>({data:{user:me()},error:null}),getSession:async()=>({data:{session:session()},error:null}),
   signInWithOAuth:async()=>{choose();return {error:null}},signOut:async()=>{mock.switch(null);return {error:null}}},
  from:table,
  rpc:async()=>role()!=='owner'?denied:{data:db.members.map(m=>{const id=Object.keys(people).find(k=>people[k].user.email===m.email);return {...m,joined:db.joined.includes(id),last_saved:db.rows[id]?.updated_at??null}}),error:null}
 })};
})();
