import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
const html=fs.readFileSync('public/downloads/atlas-complete.html','utf8');
const match=html.match(/<script type="application\/json" id="atlas-data">([\s\S]*?)<\/script>/);
assert.ok(match,'Embedded complete data');
const data=JSON.parse(match[1]);
const units=['unit1','unit2','unit3a','unit3b','unit4'];
assert.deepEqual(data.courses.map(c=>c.id),units);
assert.deepEqual(data.courses.map(c=>c.bank.length),[100,100,100,112,52]);
assert.equal(data.courses.reduce((n,c)=>n+c.terms.length,0),units.reduce((n,id)=>n+JSON.parse(fs.readFileSync('data/'+id+'-terms.json','utf8')).length,0));
assert.equal(data.figures.length,3);
assert.ok(data.figures.every(f=>f.data.startsWith('data:image/jpeg;base64,')));
for(const c of data.courses){const original=JSON.parse(fs.readFileSync('data/'+c.id+'.json','utf8'));assert.deepEqual(c.bank.map(({visualHtml,...q})=>q),original,'All original questions and answer keys preserved');for(const q of c.bank)if(q.visual||q.graphic)assert.match(q.visualHtml,/<(?:figure|div)/);}
assert.doesNotMatch(html,/<(?:script|link)[^>]+(?:src|href)=/i,'No runtime CDN or dependency');
assert.doesNotMatch(html,/\/\* ATLAS_(?:DATA|SCRIPT|STYLES) \*\//,'No unfilled template slots');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
function runtime(saved=null,blocked=false){
 const listeners=new Map(),elements=new Map();function element(id){if(!elements.has(id))elements.set(id,{id,textContent:id==='atlas-data'?JSON.stringify(data):'',innerHTML:'',classList:{toggle(){}},focus(){},setAttribute(){},querySelectorAll(){return []}});return elements.get(id);}
 const storage={value:saved};const context=vm.createContext({document:{getElementById:element,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(type,fn){listeners.set(type,fn)}},window:{addEventListener(){},scrollTo(){}},location:{hash:''},localStorage:{getItem(){if(blocked)throw Error('blocked');return storage.value},setItem(k,v){if(blocked)throw Error('blocked');storage.value=v}},setTimeout:()=>1,clearTimeout(){},setInterval(){},crypto:webcrypto,console,Uint32Array,Date});
 vm.runInContext(script,context);return {run:s=>vm.runInContext(s,context),storage,key(key,extra={}){let prevented=false;listeners.get('keydown')?.({key,target:{closest:()=>null},preventDefault(){prevented=true},...extra});return prevented;}};
}
const r=runtime();
const retired=data.retired[0];
assert.equal(retired.moduleId,'unit3b');
const old=runtime(JSON.stringify({saved:[retired.id],seen:{},session:{unit:'unit3b',mode:'exam',started:Date.now(),deadline:null,index:0,items:[{id:retired.id,options:[0,1,2,3],answer:null}]}}));
assert.equal(old.run('state.saved[0]'),retired.id,'Earlier offline bookmarks are still available');
assert.equal(old.run('state.session.items[0].id'),retired.id,'Earlier offline sessions still resume');
assert.ok(!r.run("sample('unit3b',100)").some(q=>q.id===retired.id),'Retired questions stay out of new quizzes');
for(const id of units){for(const count of [1,10,25,50,Math.min(100,data.courses.find(c=>c.id===id).bank.length)]){const questions=r.run(`sample('${id}',${count})`);assert.equal(questions.length,count);assert.equal(new Set(questions.map(x=>x.id)).size,count);assert.ok(questions.every(x=>new Set(x.options).size===4));const originals=data.courses.find(c=>c.id===id).bank;assert.ok(questions.filter(x=>originals.find(q=>q.id===x.id).math).length<=Math.floor(count/30));}}
r.run("unit='unit3a'; startSession(101,'learn',0)");assert.equal(r.run('state.session'),null,'Hard max of 100');
r.run("unit='unit3a'; startSession(50,'learn',0)");assert.equal(r.run('state.session.deadline-state.session.started'),3600000,'50 questions always use 60 minutes');
const deadline=r.run('state.session.deadline');r.run('state.session.items[0].hint=true; persist()');const resumed=runtime(r.storage.value);assert.equal(resumed.run('state.session.deadline'),deadline,'Refresh preserves deadline');assert.equal(resumed.run('state.session.items[0].hint'),true);
for(let i=0;i<50;i++)r.run(`state.session.index=${i};selected=state.session.items[${i}].options.indexOf(byId.get(state.session.items[${i}].id).answer);submitAnswer()`);
assert.equal(r.run('state.session.done'),true);assert.equal(r.run('state.session.items.filter(x=>x.answer===byId.get(x.id).answer).length'),50,'Shuffled choices score correctly');
r.run("saveQuestion('3a-core-001')");assert.ok(runtime(r.storage.value).run("state.saved.includes('3a-core-001')"),'Bookmarks persist');
r.run("unit='unit2';startSession(25,'exam',0)");assert.equal(r.run('state.session.deadline'),null,'Other lengths allow untimed');
r.run('state.session.deadline=Date.now()-1000;checkExpiry()');assert.equal(r.run('state.session.timedOut'),true);assert.equal(r.run('state.session.completed'),r.run('state.session.deadline'),'Expiry is fixed to deadline');
const blocked=runtime(null,true);blocked.run("unit='unit2';startSession(10,'learn',0);saveQuestion('2-core-001')");assert.equal(blocked.run('storageAvailable'),false,'Blocked file storage does not crash practice');
assert.equal(runtime('{bad json').run('state.session'),null,'Malformed stored JSON is recoverable');
const corrupt=runtime(JSON.stringify({saved:[],seen:{unit2:null},session:{unit:'unit2',mode:'exam',started:Date.now(),deadline:null,index:0,items:[{id:'2-1',options:[0,0,0,0],answer:null}]}}));assert.equal(corrupt.run('state.session'),null,'Malformed shuffled state is discarded');corrupt.run("unit='unit2';startSession(10,'learn',0)");assert.equal(corrupt.run('state.session.items.length'),10);
const adaptiveRun=runtime();adaptiveRun.run("unit='unit2';startSession(50,'learn',0,true)");
const adaptiveIds=adaptiveRun.run('state.session.items.map(q=>q.id).sort().join()');
for(let i=0;i<8;i++){
 adaptiveRun.run('state.session.index='+i);const level=adaptiveRun.run('byId.get(state.session.items['+i+'].id).difficulty'),correct=i%2===0,target=Math.max(1,Math.min(3,level+(correct?1:-1)));
 const prefix=adaptiveRun.run('state.session.items.slice(0,'+(i+1)+').map(q=>q.id).join()'),closest=adaptiveRun.run('Math.min(...state.session.items.slice('+(i+1)+').map(q=>Math.abs(byId.get(q.id).difficulty-'+target+')))');
 adaptiveRun.run('selected=state.session.items['+i+'].options.indexOf(byId.get(state.session.items['+i+'].id).answer);'+(correct?'':'selected=(selected+1)%4;')+'submitAnswer()');
 assert.equal(adaptiveRun.run('state.session.adaptive.target'),target);assert.equal(adaptiveRun.run('state.session.adaptive.answered'),i+1);assert.equal(adaptiveRun.run('state.session.items.map(q=>q.id).sort().join()'),adaptiveIds);assert.equal(adaptiveRun.run('state.session.items.slice(0,'+(i+1)+').map(q=>q.id).join()'),prefix);assert.equal(adaptiveRun.run('Math.abs(byId.get(state.session.items['+(i+1)+'].id).difficulty-'+target+')'),closest);
}
adaptiveRun.run('state.session.index=8;state.session.items[8].nudge=AdaptiveEngine.generateNudge(byId.get(state.session.items[8].id),state.session.adaptive);persist()');
const adaptiveRestored=runtime(adaptiveRun.storage.value);assert.equal(adaptiveRestored.run('state.session.adaptive.answered'),8);assert.equal(adaptiveRestored.run('state.session.items[8].nudge'),adaptiveRun.run('state.session.items[8].nudge'));
console.log('PASS: offline adaptive right/wrong transitions, exact set and prefix preservation, nearest-tier selection, and refresh-persistent learning state and nudges.');
const keyboard=runtime();keyboard.run("unit='unit3a';startSession(2,'learn',0)");
keyboard.key('Enter');assert.equal(keyboard.run('state.session.items[0].answer'),null,'Enter alone never guesses an answer');
keyboard.key('2');assert.equal(keyboard.run('selected'),1);keyboard.key('Enter');assert.equal(keyboard.run('state.session.items.filter(x=>x.answer!==null).length'),1);assert.equal(keyboard.run('state.session.index'),0,'First Enter shows feedback before advancing');assert.ok(keyboard.run("main.innerHTML.includes('class=\"solution\"')"));
keyboard.key('Enter',{repeat:true});assert.equal(keyboard.run('state.session.index'),0,'Holding Enter cannot skip the explanation');keyboard.key('Enter');assert.equal(keyboard.run('state.session.index'),1,'Second Enter advances');
assert.equal(keyboard.key('1',{target:{closest:selector=>selector.startsWith('input,')?{}:null}}),false,'Typing targets retain native keys');assert.equal(keyboard.run('selected'),null);
assert.equal(keyboard.key('Enter',{target:{closest:selector=>selector.startsWith('button,')?{}:null}}),false,'Other controls retain native Enter behavior');keyboard.key('d');assert.equal(keyboard.run('selected'),3);keyboard.key('Enter');assert.equal(keyboard.run('view'),'results','Last answer completes normally');
const keyboardExam=runtime();keyboardExam.run("unit='unit2';startSession(2,'exam',0)");keyboardExam.key('1');keyboardExam.key('Enter');assert.ok(!keyboardExam.run("main.innerHTML.includes('class=\"solution\"')"),'Test explanations remain hidden before completion');keyboardExam.key('Enter');assert.equal(keyboardExam.run('state.session.index'),1);
const keyboardFinal=runtime();keyboardFinal.run("unit='unit1';startSession(1,'learn',0)");keyboardFinal.key('3');keyboardFinal.key('Enter');assert.equal(keyboardFinal.run('state.session.done'),true);assert.equal(keyboardFinal.run('view'),'results');
console.log('PASS: number/letter selection, Enter check then next, no empty-answer guessing or held-key skipping, input/control focus protection, Test feedback boundaries, and final-question completion.');
console.log('PASS: all five units in the offline bundle, all current terms, matching visuals, 3 embedded class diagrams, no external runtime, revised canonical content, randomized choices, max 100, 50/60 timer, refresh persistence, grading, bookmarks, expiry, and blocked-storage fallback.');
