/* Serves the site with sample accounts instead of Google sign-in:  node tests/preview.cjs [port]
   For review and browser tests only. It never contacts the real database or Google Drive.
   /api/video runs the real handler from api/, with the sample accounts and the videos in tests/fixtures. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module');
const root=path.resolve(__dirname,'..'),fixtures=path.join(__dirname,'fixtures');
const load=Module._load;
Module._load=function(name,...rest){return name==='google-auth-library'?{GoogleAuth:class{async getAccessToken(){return 'preview'}}}:load.call(this,name,...rest)};
const video=require('../api/video.js');
Object.assign(process.env,{GOOGLE_SERVICE_ACCOUNT_JSON:'{}',SUPABASE_PUBLISHABLE_KEY:'preview',CN_DRIVE_FILE_ID:'long',
 MEDIA_REGISTRY_JSON:JSON.stringify({'db-lecture':{file:'long',status:'draft'},'se-long':{file:'long',status:'published'},'se-short':{file:'short',status:'published'},'se-draft':{file:'short',status:'draft'}})});
const roles={'preview.owner':'owner','preview.asha':'student','preview.rohan':'student'};
global.fetch=async(url,{headers})=>{
 if(url.includes('.supabase.co/')){const role=roles[headers.Authorization.slice(7)];return Response.json(role?[{role}]:[])}
 const file=path.join(fixtures,url.match(/\/files\/([\w-]+)/)[1]+'.mp4'),size=fs.statSync(file).size;
 const [,a,b]=headers.Range.match(/bytes=(\d+)-(\d+)/).map(Number);
 if(a>=size)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+size}});
 const end=Math.min(b,size-1),bytes=Buffer.alloc(end-a+1),handle=fs.openSync(file);
 fs.readSync(handle,bytes,0,bytes.length,a);fs.closeSync(handle);
 return new Response(bytes,{status:206,headers:{'Content-Range':`bytes ${a}-${end}/${size}`,'Content-Type':'video/mp4'}});
};
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'};
const folders=['css','js','data','assets','drafts'];
// publish: {SE:'tests/fixtures/SE.js'} adds a published course, as one registry line and one script line would.
module.exports=(port=8080,host='0.0.0.0',{publish={}}={})=>new Promise(done=>{
 const server=http.createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://x').pathname)}catch{res.writeHead(400);return res.end()}
  if(p==='/api/video')return video(req,Object.assign(res,{status(code){res.statusCode=code;return res}}));
  res.setHeader('Cache-Control','no-store');
  const send=(body,type)=>{res.setHeader('Content-Type',types[type]);res.end(body)};
  if(p==='/'||p==='/index.html'){
   const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^"]+/,'preview/sdk.js')
    .replace('<script src="js/courses/render.js">',Object.values(publish).map(f=>'<script src="'+f+'"></script>\n').join('')+'$&');
   return send(html,'.html');
  }
  if(p==='/preview/sdk.js')return send(fs.readFileSync(path.join(__dirname,'mock-supabase.js')),'.js');
  if(p==='/js/account-config.js')return send("window.MISSION9_CONFIG={url:'https://preview.invalid',publishableKey:'sb_publishable_preview'};",'.js');
  if(p==='/data/courses/registry.js'){
   let text=fs.readFileSync(path.join(root,p),'utf8');
   for(const c of Object.keys(publish))text=text.replace(new RegExp("(subject:'"+c+"',status:)'[\\w-]+'"),"$1'published'");
   return send(text,'.js');
  }
  if(Object.values(publish).includes(p.slice(1)))return send(fs.readFileSync(path.join(root,p)),'.js');
  const file=path.join(root,p);
  if(!folders.includes(p.split('/')[1])||!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).pipe(res);
 });
 server.listen(port,host,()=>done(server));
});
if(require.main===module)module.exports(+process.argv[2]||8080).then(s=>console.log('Preview with sample accounts on port '+s.address().port));
