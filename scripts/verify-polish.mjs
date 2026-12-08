import assert from 'node:assert/strict';
const base='http://127.0.0.1:5173';
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'});
const cookie=login.headers.getSetCookie().map(x=>x.split(';')[0]).join('; ');
async function api(path,body){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});assert.equal(r.status,200);return r.json();}
let s=await api('sessions',{moduleId:'unit3a',count:10,mode:'learn'});assert.equal(s.items[0].hintRevealed,false);assert.equal(s.items[0].correct,undefined);
s=await api('sessions/'+s.id+'/hint',{index:0});assert.equal(s.items[0].hintRevealed,true);assert.equal(s.items[0].correct,undefined);
let refreshed=await api('sessions/'+s.id);assert.equal(refreshed.items[0].hintRevealed,true);assert.equal(refreshed.items[1].hintRevealed,false);assert.equal(refreshed.items[0].correct,undefined);
let ranked=await api('sessions',{moduleId:'unit2',count:50,mode:'exam',timed:false,minutes:1});assert.equal(ranked.deadline-ranked.startedAt,3600000);assert.equal(ranked.items[0].hint,undefined);assert.equal(ranked.items[0].hintRevealed,false);
console.log('PASS: revealed hints survive refresh independently of other questions, answers remain protected, and the 50-question challenge still enforces 60 minutes in Test mode.');
