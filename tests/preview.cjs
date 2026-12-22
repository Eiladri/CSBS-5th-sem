/* Serves the site with sample accounts instead of Google sign-in:  node tests/preview.cjs [port]
   For review and browser tests only. It never contacts the real database. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'};
const folders=['css','js','data','assets'];
module.exports=(port=8080,host='0.0.0.0')=>new Promise(done=>{
 const server=http.createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://x').pathname)}catch{res.writeHead(400);return res.end()}
  res.setHeader('Cache-Control','no-store');
  const send=(body,type)=>{res.setHeader('Content-Type',types[type]);res.end(body)};
  if(p==='/'||p==='/index.html'){
   const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase[^"]+/,'preview/sdk.js');
   return send(html,'.html');
  }
  if(p==='/preview/sdk.js')return send(fs.readFileSync(path.join(__dirname,'mock-supabase.js')),'.js');
  if(p==='/js/account-config.js')return send("window.MISSION9_CONFIG={url:'https://preview.invalid',publishableKey:'sb_publishable_preview'};",'.js');
  const file=path.join(root,p);
  if(!folders.includes(p.split('/')[1])||!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).pipe(res);
 });
 server.listen(port,host,()=>done(server));
});
if(require.main===module)module.exports(+process.argv[2]||8080).then(s=>console.log('Preview with sample accounts on port '+s.address().port));
