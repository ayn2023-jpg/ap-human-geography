import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import ts from 'typescript';
import {webcrypto} from 'node:crypto';
function load(file,dependencies={}){const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports,require:name=>{assert.ok(name in dependencies,name);return dependencies[name];},Uint8Array,Map,Set,atob,Response,crypto:webcrypto,console:{warn(){}}});return exports;}
const images=load('lib/profile-images.ts'),jpeg=fs.readFileSync('tests/fixtures/profile-photo.jpg'),photo='data:image/jpeg;base64,'+jpeg.toString('base64');
assert.ok(images.sanitizeProfileJpeg(jpeg).length>100);
const tag=Buffer.from('Exif\0\0PRIVATE-TEST-METADATA'),app=Buffer.concat([Buffer.from([255,225,0,tag.length+2]),tag]),tagged=Buffer.concat([jpeg.subarray(0,2),app,jpeg.subarray(2)]),clean=images.sanitizeProfileJpeg(tagged);
assert.ok(!Buffer.from(clean).includes(tag));assert.deepEqual(Buffer.from(clean),Buffer.from(images.sanitizeProfileJpeg(jpeg)));
for(const bytes of [jpeg.subarray(0,jpeg.length-1),Buffer.concat([jpeg,Buffer.from('<script>bad</script>')]),Buffer.alloc(98305)])assert.throws(()=>images.sanitizeProfileJpeg(bytes));
const frame=jpeg.indexOf(Buffer.from([255,192]));assert.ok(frame>0);
for(const mutate of [b=>b[frame+1]=194,b=>b[frame+5]=0,b=>b[frame+13]=b[frame+10],b=>b[frame+11]=0,b=>b[frame+12]=3]){const b=Buffer.from(jpeg);mutate(b);assert.throws(()=>images.sanitizeProfileJpeg(b));}
for(const value of ['https://example.com/photo.jpg','data:image/svg+xml;base64,PHN2Zy8+','data:image/jpeg;base64,!!!!',null])assert.throws(()=>images.decodeProfilePhoto(value));
class HttpError extends Error{constructor(status,message){super(message);this.status=status;}}
function harness(){
 const rows=new Map(),objects=new Map(),fault={write:null,put:false,remove:false,readAfterFailure:false},state={writeFailed:false};
 const bucket={async put(key,bytes){if(fault.put)throw Error('put unavailable');objects.set(key,new Uint8Array(bytes));},async delete(key){if(fault.remove)throw Error('delete unavailable');objects.delete(key);},async get(key){const bytes=objects.get(key);return bytes?{body:bytes,size:bytes.length}:null;}};
 async function one(sql,...p){if(state.writeFailed&&fault.readAfterFailure)throw Error('read unavailable');if(sql.includes('WHERE photo_key=')){const found=[...rows.entries()].find(([,r])=>r.photo_key===p[0]);return found?{user_id:found[0]}:null;}const row=rows.get(p[0]);return row?{...row}:null;}
 async function run(sql,...p){if(fault.write==='before'){state.writeFailed=true;throw Error('write failed');}let changes=0;
  if(sql.startsWith('INSERT')){if(!rows.has(p[0])){rows.set(p[0],{name:p[1],avatar:p[2],photo_key:p[3]});changes=1;}}
  else{const row=rows.get(p[sql.includes('photo_key=?')?3:2]);if(row&&(!sql.includes('photo_key IS')||row.photo_key===p[4])){row.name=p[0];row.avatar=p[1];if(sql.includes('photo_key=?'))row.photo_key=p[2];changes=1;}}
  if(fault.write==='after'){state.writeFailed=true;throw Error('response lost after commit');}return {meta:{changes}};
 }
 const service=load('lib/profile-service.ts',{'cloudflare:workers':{env:{BUCKET:bucket}},'./quiz-service':{one,run,HttpError},'./profile-images':images});return {rows,objects,fault,...service};
}
const replace={name:'Photo QA',avatar:2,photoAction:'replace',photo};
let h=harness(),saved=await h.saveProfile('owner',replace);assert.ok(saved.photoUrl);assert.equal(h.objects.size,1);const first=saved.photoUrl;
await h.saveProfile('owner',{name:'Renamed',avatar:3});assert.equal(h.rows.get('owner').photo_key.split('/').pop(),first.split('/').pop()+'.jpg');
const response=await h.getProfilePhoto(first.split('/').pop());assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'image/jpeg');assert.equal(response.headers.get('x-content-type-options'),'nosniff');
saved=await h.saveProfile('owner',{name:'Renamed',avatar:3,photoAction:'remove'});assert.equal(saved.photoUrl,null);assert.equal(h.objects.size,0);await assert.rejects(()=>h.getProfilePhoto(first.split('/').pop()),e=>e.status===404);
for(const [kind,value] of [['put',true],['write','before']]){h=harness();await h.saveProfile('owner',replace);const old=h.rows.get('owner').photo_key;h.fault[kind]=value;await assert.rejects(()=>h.saveProfile('owner',replace));assert.equal(h.rows.get('owner').photo_key,old);assert.ok(h.objects.has(old));assert.equal(h.objects.size,1);}
h=harness();h.fault.write='before';await assert.rejects(()=>h.saveProfile('new-owner',replace));assert.equal(h.objects.size,0,'Failed first INSERT cleans an unreferenced upload');
h=harness();await h.saveProfile('owner',replace);h.fault.write='after';saved=await h.saveProfile('owner',replace);assert.equal(saved.photoUrl,images.profilePhotoUrl(h.rows.get('owner').photo_key));assert.equal(h.objects.size,1,'Ambiguous committed save retains its winning object');
h=harness();await h.saveProfile('owner',replace);h.fault.write='before';h.fault.readAfterFailure=true;await assert.rejects(()=>h.saveProfile('owner',replace));assert.equal(h.objects.size,2,'Uncertain reference verification retains rather than deletes a possibly active object');
h=harness();await h.saveProfile('owner',replace);h.fault.remove=true;saved=await h.saveProfile('owner',replace);assert.ok(h.objects.has(h.rows.get('owner').photo_key));assert.ok(saved.photoUrl,'Old-object cleanup failure does not fail a committed save');
for(const actions of [['replace','replace'],['replace','remove']]){h=harness();await h.saveProfile('owner',replace);const result=await Promise.allSettled(actions.map(photoAction=>h.saveProfile('owner',{name:'Race QA',avatar:1,photoAction,...(photoAction==='replace'?{photo}:{})})));assert.equal(result.filter(r=>r.status==='fulfilled').length,1);assert.equal(result.find(r=>r.status==='rejected').reason.status,409);const key=h.rows.get('owner').photo_key;assert.equal(h.objects.size,key?1:0);if(key)assert.ok(h.objects.has(key));}
console.log('PASS: bounded baseline JPEGs, metadata stripping, malformed headers, ownership-scoped writes, keep/remove, conflict cleanup, R2 failures, and ambiguous DB outcomes.');
if(!process.argv.includes('--api'))process.exit(0);
const base='http://127.0.0.1:5173',login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function api(path,body,status=200,headers={}){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json',...headers},body:body?JSON.stringify(body):undefined});const raw=await r.text();let data;try{data=JSON.parse(raw);}catch{assert.equal(r.status,403,path+': '+raw);data={error:raw};}assert.equal(r.status,status,path+': '+JSON.stringify(data));return data;}
const before=await api('bootstrap'),original=before.profile;let originalBytes;
if(original?.photoUrl)originalBytes=Buffer.from(await (await fetch(base+original.photoUrl,{headers:{Cookie:cookie}})).arrayBuffer());
try{
 const stored=await api('profile',replace),url=stored.profile.photoUrl;assert.ok(url);assert.equal((await api('bootstrap')).profile.photoUrl,url);
 let r=await fetch(base+url,{headers:{Cookie:cookie}});assert.equal(r.status,200);const served=Buffer.from(await r.arrayBuffer());assert.deepEqual(served,Buffer.from(images.sanitizeProfileJpeg(jpeg)));
 r=await fetch(base+url);assert.equal(r.status,401);
 await api('profile-photo/bad-id',undefined,404);await api('profile-photo/00000000-0000-0000-0000-000000000000',undefined,404);
 for(const body of [{...replace,photo:'https://example.com/image.jpg'},{...replace,photo:'data:image/svg+xml;base64,PHN2Zy8+'},{...replace,photo:photo+'AAAA'},{...replace,photoAction:'other'}])await api('profile',body,400);
 await api('profile',replace,403,{Origin:'https://example.com'});
 r=await fetch(base+'/api/profile',{method:'POST',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:' '.repeat(150001)});assert.equal(r.status,413);
 r=await fetch(base+'/api/profile',{method:'POST',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:new ReadableStream({start(controller){controller.enqueue(new TextEncoder().encode(' '.repeat(75001)));controller.enqueue(new TextEncoder().encode(' '.repeat(75001)));controller.close();}}),duplex:'half'});assert.equal(r.status,413);
 assert.equal((await api('bootstrap')).profile.photoUrl,url);
 await api('profile',{name:'Photo QA',avatar:1});assert.equal((await api('bootstrap')).profile.photoUrl,url,'Old API clients keep the photo');
 let board=await api('leaderboard?unit=unit1');if(!board.myEntry){let s=await api('sessions',{moduleId:'unit1',count:50,mode:'learn'});const bank=JSON.parse(fs.readFileSync('data/unit1.json'));for(let i=0;i<50;i++){const q=s.items[i],source=bank.find(x=>x.id===q.id);s=await api('sessions/'+s.id+'/answer',{index:i,choice:q.choices.indexOf(source.choices[source.answer])});}board=await api('leaderboard?unit=unit1');}assert.equal(board.myEntry.photoUrl,url);assert.equal(board.rows.find(r=>r.isYou).photoUrl,url);
 await api('profile',{name:'Photo QA',avatar:1,photoAction:'remove'});assert.equal((await api('bootstrap')).profile.photoUrl,null);await api(url.replace('/api/',''),undefined,404);
 console.log('PASS: real R2/D1 upload, account and leaderboard photos, authenticated image GET, JSON 404s, CSRF, bad payloads, streamed size limit, old-client compatibility, and removal.');
}finally{if(original)await api('profile',{name:original.name,avatar:original.avatar,photoAction:originalBytes?'replace':'remove',...(originalBytes?{photo:'data:image/jpeg;base64,'+originalBytes.toString('base64')}: {})});}
