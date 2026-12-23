const assert = require('node:assert/strict');
const Module = require('node:module');
const original = Module._load;
Module._load = function(name,...args) {
  if (name==='google-auth-library') return {GoogleAuth:class {async getAccessToken(){return 'fake'}}};
  return original.call(this,name,...args);
};
const handler = require('../api/cn.js');
let approved = false, driveStatus=206;
global.fetch = async (url,options)=>{
  if(url.includes('supabase.co/'))return Response.json(approved?[{role:'student'}]:[]);
  if(options.headers.Range==='bytes=100-100')return new Response('d',{status:206,headers:{'Content-Range':'bytes 100-100/104'}});
  assert.equal(options.headers.Range,'bytes=100-12583011');
  return new Response('data',{status:driveStatus,headers:{'Content-Range':'bytes 100-103/104'}});
};
async function request(method,headers={}) {
  const res=Object.assign(new (require('node:stream').Writable)({
    write(chunk,encoding,done){this.data=chunk;done()}
  }),{headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},
    writeHead(n,h){this.code=n;Object.assign(this.headers,h)},end(data){if(data)this.data=data;return require("node:stream").Writable.prototype.end.call(this)}});
  await handler({method,headers},res);
  return res;
}
(async()=>{
  Object.assign(process.env,{CN_DRIVE_FILE_ID:'fake',GOOGLE_SERVICE_ACCOUNT_JSON:'{}',SUPABASE_PUBLISHABLE_KEY:'fake'});
  const headers={cookie:'__Secure-m9cn=abc',range:'bytes=100-'};
  assert.equal((await request('GET')).code,401);
  assert.equal((await request('GET',headers)).code,403);
  approved=true;
  assert.match((await request('POST',{authorization:'Bearer abc'})).headers['Set-Cookie'],/HttpOnly/);
  assert.equal((await request('GET',{...headers,range:'bytes=2-1'})).code,416);
  const response=await request('GET',headers);
  assert.equal(response.code,206);
  assert.equal(response.data.toString(),'data');
  assert.equal((await request('HEAD',headers)).headers['Content-Length'],'104');
  driveStatus=404;
  assert.equal((await request('GET',headers)).code,404);
  assert.match((await request('DELETE')).headers['Set-Cookie'],/Max-Age=0/);
  console.log('CN endpoint checks passed');
})();
