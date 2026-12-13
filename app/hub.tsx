'use client';
import {useState,useEffect,useRef,useMemo,useId} from 'react';
import Leaderboard from './leaderboard';
import {mergeSessionUpdate} from '../lib/session-updates';
import Avatar from './avatar';
import ProfileEditor from './profile-editor';
import OnlinePresence from './online-presence';
import CoursePreview from './course-preview';
import {courseIcon} from './course-icon';
import PlatformHandbook from './platform-handbook';
import SiteFooter from './site-footer';
import Visual from './question-visual';
import StudyFlashcards from './study-flashcards';
import StudyLibrarySkeleton from './study-library-skeleton';
import {readStudyPlace,readLastStudyUnit,saveStudyPlace,restoreStudyPlace,readStudyReview,writeStudyReview} from '../lib/study-place';
import {SessionReviewPlan} from './study-assistant';
import {LEADERBOARD_QUESTION_COUNT,LEADERBOARD_TIME_MINUTES,LEADERBOARD_TIME_MS} from '../lib/leaderboard-rules';
import {ArrowRight,ArrowLeft,ArrowUpRight,BookOpen,Bookmark,Check,CheckCircle2,ChevronRight,Clock3,Compass,Flame,HelpCircle,Home,LayoutGrid,Lightbulb,LoaderCircle,LogOut,Search,Settings2,ShieldCheck,Sparkles,Target,Trophy,UserRound,X,Zap,RotateCcw,Pause,Menu,LockKeyhole,Download,Shuffle,Flag} from 'lucide-react';
const time=(ms:number)=>`${Math.floor(Math.max(0,ms)/60000)}:${String(Math.floor(Math.max(0,ms)/1000)%60).padStart(2,'0')}`;
const percent=(n:number,d:number)=>d?Math.round(n/d*100):0;
async function api(path:string,body?:any,method?:string,signal?:AbortSignal):Promise<any>{const r=await fetch('/api/'+path,{method:method|| (body?'POST':'GET'),headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin',cache:'no-store',signal});const d:any=await r.json();if(!r.ok)throw Object.assign(Error(d.error||'Please try again.'),{status:r.status});return d;}
function Modal({title,onClose,children,wide=false,dismissible=true,error}:{title:string;onClose:()=>void;children:React.ReactNode;wide?:boolean;dismissible?:boolean;error?:string}){
 const titleId=useId();
 const ref=useRef<HTMLDialogElement>(null),closeTimer=useRef<ReturnType<typeof setTimeout>|null>(null),[closing,setClosing]=useState(false);
 useEffect(()=>{const d=ref.current,prior=document.body.style.overflow;document.body.style.overflow='hidden';d?.showModal();return()=>{d?.close();document.body.style.overflow=prior;if(closeTimer.current)clearTimeout(closeTimer.current);};},[]);
 function close(){if(!dismissible||closing)return;setClosing(true);closeTimer.current=setTimeout(onClose,150);}
 return <dialog ref={ref} aria-labelledby={titleId} className={`modal ${wide?'wide':''} ${closing?'closing':''}`} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}><div className="modal-head"><h2 id={titleId}>{title}</h2>{dismissible&&<button className="icon-btn" onClick={close} aria-label="Close dialog"><X size={20}/></button>}</div>{error&&<div className="error" role="alert">{error}</div>}{children}</dialog>;
}
export default function Hub({signIn,signOut}:{signIn:string;signOut:string}){
 const [boot,setBoot]=useState<any>(null),[view,setView]=useState('dashboard'),[busy,setBusy]=useState(false),[error,setError]=useState(''),[toast,setToast]=useState(''),[handbook,setHandbook]=useState(false),[profileOpen,setProfileOpen]=useState(false),[profileSaving,setProfileSaving]=useState(false),[setup,setSetup]=useState<any>(null),[count,setCount]=useState(LEADERBOARD_QUESTION_COUNT),[mode,setMode]=useState('learn'),[timed,setTimed]=useState(false),[minutes,setMinutes]=useState(60),[session,storeSession]=useState<any>(null),[index,setIndex]=useState(0),[choice,setChoice]=useState<number|null>(null),[hint,setHint]=useState(false),[now,setNow]=useState(Date.now()),[gate,setGate]=useState(false),[finishPrompt,setFinishPrompt]=useState(false),[filter,setFilter]=useState('all'),[search,setSearch]=useState(''),[leaderUnit,setLeaderUnit]=useState('unit3a'),[studyLoading,setStudyLoading]=useState(false),[libraryError,setLibraryError]=useState(''),[studyRevision,setStudyRevision]=useState(0),[terms,setTerms]=useState<any[]>([]),[library,setLibrary]=useState<any[]>([]),[studyUnit,setStudyUnit]=useState('unit3a'),[flash,setFlash]=useState(0),[flipped,setFlipped]=useState(false),[review,setReview]=useState<any>(null),[mobileMenu,setMobileMenu]=useState(false);
 const [studyTopic,setStudyTopic]=useState('all'),[lastStudyUnit,setLastStudyUnit]=useState<string|null>(null);
 const [reviewOnly,setReviewOnly]=useState(false),[reviewFlash,setReviewFlash]=useState(0),[reviewIds,setReviewIds]=useState<string[]>([]);
 const [focusMode,setFocusMode]=useState(false);
 const [knownIds,setKnownIds]=useState<string[]>([]);
 const SetupIcon=courseIcon(setup?.icon);
 const [curriculum,setCurriculum]=useState<any>(null),[adaptive,setAdaptive]=useState(true),[quitPrompt,setQuitPrompt]=useState<any>(null);
 const epochRef=useRef<string|null>(null),libraryIdentity=useRef<string|null>(null);
 const locked=useRef(false),expiryRetryAt=useRef(0),clockOffset=useRef(0);
 const signed=!!boot?.signedIn,profile=boot?.profile,courses=boot?.courses||[],attempts=boot?.attempts||[],bookmarks=boot?.bookmarks||[],q=session?.items?.[index];
 const studyStorageKey=signed&&boot.userKey&&boot.progressEpoch?.id?'atlas-study-place-v1:'+boot.userKey+':'+boot.progressEpoch.id:null;
 const knownStorageKey=studyStorageKey?studyStorageKey+':known':null;
 const resumeStudyCourse=courses.find((course:any)=>course.id===lastStudyUnit);
 const isRankedSetup=count===LEADERBOARD_QUESTION_COUNT;
 const maxCount=Math.min(100,setup?.count||100),countPresets=[...new Set([10,25,50,maxCount])].filter(n=>n<=maxCount);
 function setSession(next:any){if(next?.done){setBoot((before:any)=>before?.active?.id===next.id?{...before,active:null}:before);try{if(sessionStorage.getItem('atlas-active-session')===next.id)sessionStorage.removeItem('atlas-active-session');}catch{}}if(typeof next?.serverNow==='number')clockOffset.current=next.serverNow-Date.now();storeSession(next);setNow(Date.now()+clockOffset.current);}
 const nameOf=(id:string)=>courses.find((c:any)=>c.id===id)?.code?.replace('UNIT','Unit')||(id==='sample'?'Mixed sample':'Quiz');
 async function task(fn:()=>Promise<any>){if(locked.current)return;locked.current=true;setBusy(true);setError('');try{return await fn();}catch(e){if((e as any).status===410||((e as any).status===404&&view==='quiz')){setSession(null);setView(signed?'dashboard':'welcome');try{sessionStorage.removeItem('atlas-active-session');}catch{}await refresh();setError('');}else if((e as any).status===409&&view==='quiz'&&session?.id){try{setActive(await api('sessions/'+session.id));setToast('Session updated from your other tab. Continue here.');}catch{setError('Could not refresh this session. Please try again.');}}else setError((e as Error).message);}finally{locked.current=false;setBusy(false);}}
 async function refresh(){
  const b=await api('bootstrap'),epoch=b.progressEpoch?.id;
  if(epoch){
   const changed=!!epochRef.current&&epochRef.current!==epoch;epochRef.current=epoch;
   try{if(localStorage.getItem('atlas-progress-epoch')!==epoch){
    for(const key of Object.keys(localStorage))if(key.startsWith('atlas-account-cache:')||key.startsWith('atlas-reset-seen:'))localStorage.removeItem(key);
    localStorage.setItem('atlas-progress-epoch',epoch);sessionStorage.removeItem('atlas-active-session');
   }}catch{}
   if(changed){setSession(null);setView(b.signedIn?'dashboard':'welcome');try{sessionStorage.removeItem('atlas-active-session');}catch{}}
  }
  setBoot(b);if(b.signedIn){try{localStorage.setItem('atlas-account-cache:'+b.userKey,JSON.stringify({epoch,attempts:b.attempts,stats:b.stats,profile:b.profile,updatedAt:Date.now()}));}catch{}}return b;
 }
 function setActive(s:any){expiryRetryAt.current=0;setNow(Date.now()+clockOffset.current);setSession(s);if(s.guest&&s.done){setGate(true);setView('welcome');return;}setIndex(s.guest?s.answered:Math.max(0,s.items.findIndex((x:any)=>x.selected===null)));setView(s.done?'results':'quiz');setChoice(null);setHint(false);try{if(!s.done)sessionStorage.setItem('atlas-active-session',s.id);}catch{}}
 useEffect(()=>{task(async()=>{const b=await refresh();let activeId:string|null=null;try{activeId=sessionStorage.getItem('atlas-active-session');}catch{}if(activeId){try{const s=await api('sessions/'+activeId);if(b.signedIn||!s.done&&s.guest){setActive(s);if(s.done&&b.signedIn)await refresh();}}catch{try{sessionStorage.removeItem('atlas-active-session');}catch{}}}});},[]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3000);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>{setChoice(q?.selected??null);setHint(false);},[index,q?.id]);
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});document.getElementById('question-heading')?.focus({preventScroll:true});},[view,index]);
 useEffect(()=>{if(view!=='quiz'||!session?.deadline||session.done)return;const t=setInterval(()=>setNow(Date.now()+clockOffset.current),500);return()=>clearInterval(t);},[view,session?.id,session?.deadline,session?.done]);
 useEffect(()=>{
  if(view==='quiz'&&session?.deadline&&now>=session.deadline&&!session.done&&!locked.current&&now>=expiryRetryAt.current){
   expiryRetryAt.current=now+3000;
   task(async()=>{const next=await api('sessions/'+session.id);setSession(next);if(next.done){setView('results');await refresh();}});
  }
 },[now,view,session?.id,busy]);
 useEffect(()=>{
  const unit=studyStorageKey?readLastStudyUnit(studyStorageKey,courses.map((course:any)=>course.id)):null;
  setLastStudyUnit(unit);setStudyUnit(unit||'unit3a');
 },[studyStorageKey]);
 useEffect(()=>{
  if(!signed||!profile||view!=='learn')return;
  const controller=new AbortController();libraryIdentity.current=null;setStudyLoading(true);setLibraryError('');setLibrary([]);setTerms([]);setCurriculum(null);
  api('library?unit='+encodeURIComponent(studyUnit),undefined,undefined,controller.signal)
   .then(collection=>{if(!controller.signal.aborted){
    const saved=studyStorageKey?readStudyPlace(studyStorageKey,studyUnit):null;
    const restored=restoreStudyPlace(collection.questions,saved);
    libraryIdentity.current=studyStorageKey+':'+studyUnit;
    setLibrary(restored.questions);setTerms(collection.terms);setCurriculum(collection.curriculum||null);
    setStudyTopic(restored.topic);setFlash(restored.position);setFlipped(false);
    setKnownIds(knownStorageKey?readStudyReview(knownStorageKey,studyUnit)??[]:[]);
    setReviewIds(studyStorageKey?(readStudyReview(studyStorageKey,studyUnit)||[]):[]);
    setReviewOnly(false);setReviewFlash(0);
   }})
   .catch(e=>{if(!controller.signal.aborted)setLibraryError(e.message);})
   .finally(()=>{if(!controller.signal.aborted)setStudyLoading(false);});
  return()=>controller.abort();
 },[view,studyUnit,signed,!!profile,studyRevision,studyStorageKey]);
 useEffect(()=>{
  const mobile=window.matchMedia('(max-width:760px)');
  const closeOnDesktop=()=>{if(!mobile.matches)setMobileMenu(false);};
  closeOnDesktop();mobile.addEventListener('change',closeOnDesktop);
  return()=>mobile.removeEventListener('change',closeOnDesktop);
 },[]);
 useEffect(()=>{if(!mobileMenu)return;const prior=document.body.style.overflow;document.body.style.overflow='hidden';const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')setMobileMenu(false)};window.addEventListener('keydown',escape);return()=>{document.body.style.overflow=prior;window.removeEventListener('keydown',escape);};},[mobileMenu]);
 useEffect(()=>{if(!signed||view==='quiz'||profileOpen)return;const resume=()=>{if(document.visibilityState==='visible'&&!locked.current)refresh().catch(()=>{});};window.addEventListener('focus',resume);return()=>window.removeEventListener('focus',resume);},[signed,view,profileOpen]);
 useEffect(()=>{
  if(view!=='quiz'||!q||busy||handbook||profileOpen||setup||gate||finishPrompt||quitPrompt||mobileMenu)return;
  const handleQuizKey=(event:KeyboardEvent)=>{
   const target=event.target instanceof Element?event.target:null;
   if(event.defaultPrevented||event.isComposing||event.ctrlKey||event.altKey||event.metaKey||target?.closest('input,textarea,select,dialog,summary,a,[contenteditable]:not([contenteditable="false"])'))return;
   const key=event.key.toLowerCase();
   if(key==='enter'){
    const control=target?.closest('button,[role="button"],[role="switch"]');
    if(control&&!target?.closest('.answer,[data-quiz-primary]'))return;
    // A focused, unselected answer retains its normal Enter-to-select action.
    if(q.selected===null&&target?.closest('.answer[aria-pressed="false"]'))return;
    event.preventDefault();if(event.repeat)return;
    if(q.selected!==null)advanceQuestion();else if(choice!==null)void answer();
    return;
   }
   if(event.repeat||q.selected!==null)return;
   const option=key.length===1&&'abcd'.includes(key)?'abcd'.indexOf(key):key.length===1&&'1234'.includes(key)?'1234'.indexOf(key):-1;
   if(option>=0){event.preventDefault();setChoice(option);document.getElementById('question-heading')?.focus({preventScroll:true});}
  };
  window.addEventListener('keydown',handleQuizKey);return()=>window.removeEventListener('keydown',handleQuizKey);
 },[view,q?.id,q?.selected,choice,index,session?.id,session?.answered,session?.total,busy,handbook,profileOpen,setup,gate,finishPrompt,quitPrompt,mobileMenu]);
 const totals=useMemo(()=>({correct:(boot?.stats||[]).reduce((n:number,a:any)=>n+a.correct,0),total:(boot?.stats||[]).reduce((n:number,a:any)=>n+a.total,0),attempts:(boot?.stats||[]).reduce((n:number,a:any)=>n+a.attempts,0)}),[boot?.stats]);
 const statsFor=(id:string)=>{const a=(boot?.stats||[]).find((x:any)=>x.moduleId===id);return {attempts:a?.attempts||0,avg:Math.round(a?.avg||0)};};
 function navigate(v:string){if(v===view){setMobileMenu(false);return;}if(v==='learn'){setStudyLoading(true);setLibraryError('');}setView(v);setFilter('all');setSearch('');setMobileMenu(false);setReview(null);setFlipped(false);try{sessionStorage.removeItem('atlas-active-session');}catch{}}
 function openBoard(id:string){setLeaderUnit(id);navigate('leaderboard');}
 function rankedSetup(course:any,nextMode='learn'){setSetup(course);setCount(LEADERBOARD_QUESTION_COUNT);setMode(nextMode);}
 async function start(){await task(async()=>{const s=await api('sessions',{moduleId:setup.id,count:Number(count),mode,adaptive:mode==='learn'&&adaptive,timed:isRankedSetup||timed,minutes:isRankedSetup?LEADERBOARD_TIME_MINUTES:Number(minutes)});setSetup(null);setActive(s);await refresh();});}
 async function sessionAction(action:'answer'|'hint',body:any){
  const next=await api(`sessions/${session.id}/${action}`,{...body,compact:true});
  try{return mergeSessionUpdate(session,next);}catch{return api('sessions/'+session.id);}
 }
 function showStudyHint(){
  if(locked.current||!q||session?.mode!=='learn'||q.selected!==null)return;
  if(q.hint)setHint(true);
  void task(async()=>{try{const s=await sessionAction('hint',{index,questionId:q.id});setSession(s);setHint(true);}catch(error){setHint(false);throw error;}});
 }
 async function answer(){if(choice===null)return;await task(async()=>{const s=await sessionAction('answer',{index,choice,questionId:q.id});setSession(s);if(s.guest&&s.done){setGate(true);setView('welcome');}else if(s.done){setView('results');await refresh();}});}
 async function end(){setFinishPrompt(false);await task(async()=>{const s=await api(`sessions/${session.id}/finish`,{});setSession(s);setView(s.guest?'welcome':'results');if(s.guest)setGate(true);else await refresh();});}
 async function quit(){const id=quitPrompt?.id;if(!id)return;await task(async()=>{await api('sessions/'+id+'/quit',{});setQuitPrompt(null);if(session?.id===id)setSession(null);setBoot((before:any)=>before?.active?.id===id?{...before,active:null}:before);try{if(sessionStorage.getItem('atlas-active-session')===id)sessionStorage.removeItem('atlas-active-session');}catch{}await refresh();setToast('Session quit. Your study stats are unchanged.');});}
 function advanceQuestion(){if(!session||!q||q.selected===null||busy)return;if(index<session.total-1){setChoice(null);setHint(false);setIndex(index+1);}else if(session.answered===session.total)void end();else setFinishPrompt(true);}
 async function bookmark(question:any,moduleId:string){if(!signed){setGate(true);return;}if(moduleId==='sample'){if(!question.moduleId)return;moduleId=question.moduleId;}const exists=bookmarks.some((b:any)=>b.id===question.id);await task(async()=>{await api('bookmarks',{questionId:question.id,moduleId,...(session?.items?.some((x:any)=>x.id===question.id)?{sessionId:session.id}:{})},exists?'DELETE':'POST');await refresh();setToast(exists?'Removed from saved questions':'Saved for later');});}
 function openStudy(unit:string){if(view==='learn'&&studyUnit===unit){setMobileMenu(false);return;}window.scrollTo({top:0,behavior:'instant'});setStudyUnit(unit);setStudyTopic('all');setSearch('');setFlash(0);setFlipped(false);setCurriculum(null);setLibrary([]);setTerms([]);setStudyLoading(true);navigate('learn');}
 const currentCourse=courses.find((c:any)=>c.id===session?.moduleId);
 const query=search.trim().toLowerCase();
 const savedQuestions=bookmarks.filter((b:any)=>(filter==='all'||b.moduleId===filter)&&(!query||(b.question.prompt+' '+b.question.topic).toLowerCase().includes(query)));
 const libraryTopics=useMemo(()=>[...new Set(library.map(question=>question.topic))].sort((a,b)=>a.localeCompare(b)),[library]);
 const reviewSet=useMemo(()=>new Set(reviewIds),[reviewIds]);
 const markedCount=library.filter(question=>reviewSet.has(question.id)).length;
 const matchingCards=useMemo(()=>library.filter(question=>
  (studyTopic==='all'||question.topic===studyTopic)&&
  (!query||[question.studyPrompt,question.prompt,question.focus,question.explanation,question.topic,...question.choices].join(' ').toLowerCase().includes(query))
 ),[library,query,studyTopic]);
 const libraryQuestions=useMemo(()=>reviewOnly?matchingCards.filter(question=>reviewSet.has(question.id)):matchingCards,[matchingCards,reviewOnly,reviewSet]);
 const flashPosition=libraryQuestions.length
  ?reviewOnly?Math.min(reviewFlash,libraryQuestions.length-1):flash%libraryQuestions.length
  :0;
 const flashQuestion=libraryQuestions[flashPosition];
 const knownSet=useMemo(()=>new Set(knownIds),[knownIds]);
 const knownCount=library.filter(card=>knownSet.has(card.id)).length;
 const nextUnlearned=libraryQuestions.findIndex((_,offset)=>{
  const index=(flashPosition+offset+1)%libraryQuestions.length;
  return index!==flashPosition&&!knownSet.has(libraryQuestions[index].id);
 });
 function selectStudyCard(position:number){
  if(reviewOnly)setReviewFlash(position);else setFlash(position);
  setFlipped(false);
 }
 function toggleKnown(){
  if(!flashQuestion)return;
  const cards=new Set((knownStorageKey&&readStudyReview(knownStorageKey,studyUnit))||knownIds);
  const id=flashQuestion.id,wasKnown=cards.has(id);
  if(wasKnown)cards.delete(id);else cards.add(id);
  const next=[...cards];
  setKnownIds(next);
  const persisted=knownStorageKey&&writeStudyReview(knownStorageKey,studyUnit,next);
  setToast(persisted?(wasKnown?'Card moved back to practice':'Card marked known'):'Updated for this visit');
 }
 const libraryCourse=courses.find((c:any)=>c.id===studyUnit);
 const filteredTerms=terms.filter(t=>[t.name,t.definition,t.example,t.contrast].join(' ').toLowerCase().includes(query));
 useEffect(()=>{
  if(view!=='learn'||studyLoading||libraryError||!studyStorageKey||query||reviewOnly||!flashQuestion||libraryIdentity.current!==studyStorageKey+':'+studyUnit)return;
  const saved=saveStudyPlace(studyStorageKey,studyUnit,{questionId:flashQuestion.id,topic:studyTopic,order:library.map(question=>question.id)});
  if(saved)setLastStudyUnit(studyUnit);
 },[view,studyLoading,libraryError,studyStorageKey,studyUnit,query,flashQuestion?.id,studyTopic,library,reviewOnly]);
 function toggleReviewCard(){
  if(!flashQuestion)return;
  const id=flashQuestion.id,marked=reviewSet.has(id);
  const stored=studyStorageKey?readStudyReview(studyStorageKey,studyUnit):null;
  const next=new Set(stored??reviewIds);
  if(marked)next.delete(id);else next.add(id);
  const cards=[...next];
  setReviewIds(cards);
  if(studyStorageKey)writeStudyReview(studyStorageKey,studyUnit,cards);
  if(reviewOnly&&marked){setReviewFlash(flashPosition);setFlipped(false);}
  setToast(marked?'Removed from review list':'Added to review list');
 }
 function resetFlashPosition(){setFlash(0);setReviewFlash(0);setFlipped(false);}
 function shuffleStudyDeck(){
  if(libraryQuestions.length<2)return;
  const next=[...libraryQuestions];
  for(let index=next.length-1;index>0;index--){
   const swap=crypto.getRandomValues(new Uint32Array(1))[0]%(index+1);
   [next[index],next[swap]]=[next[swap],next[index]];
  }
  if(next[0].id===flashQuestion.id)[next[0],next[1]]=[next[1],next[0]];
  const selected=new Set(next.map(question=>question.id));
  let index=0;
  const shuffledLibrary=library.map(question=>selected.has(question.id)?next[index++]:question);
  if(reviewOnly){
   const currentId=matchingCards[flash%matchingCards.length]?.id;
   const matchingIds=new Set(matchingCards.map(question=>question.id));
   setFlash(Math.max(0,shuffledLibrary.filter(question=>matchingIds.has(question.id)).findIndex(question=>question.id===currentId)));
   setReviewFlash(0);setFlipped(false);
  }else resetFlashPosition();
  setLibrary(shuffledLibrary);setToast('Flashcards shuffled');
 }
 const brand=<button className="brand" onClick={()=>signed&&profile?navigate('dashboard'):setView('welcome')}><span className="brand-symbol"><Compass size={23}/></span><span>atlas<span className="brand-dot">.</span><small>AP HUMAN GEOGRAPHY</small></span></button>;
 const signLink=<a className="btn primary" href={signIn} target="_top"><Sparkles size={17}/>Sign in with ChatGPT<ArrowUpRight size={17}/></a>;
 const handbookModal=handbook&&<Modal title="Platform handbook" onClose={()=>setHandbook(false)} wide><PlatformHandbook/></Modal>;
 const welcome=!signed||!profile;
 useEffect(()=>{
  if(view!=='quiz'||!focusMode)return;
  const exit=(event:KeyboardEvent)=>{if(event.key==='Escape'&&!event.defaultPrevented&&!document.querySelector('dialog[open]'))setFocusMode(false);};
  window.addEventListener('keydown',exit);
  return ()=>window.removeEventListener('keydown',exit);
 },[view,focusMode]);
 if(!boot&&!error)return <div className="loading"><Compass size={34}/><p>Loading Atlas…</p></div>;
 const themeUnit=(session&&['quiz','results'].includes(view)?session.moduleId:view==='learn'?studyUnit:null);
 return <div className="app-shell" data-unit-theme={setup?.id||themeUnit||undefined} data-quiz-focus={view==='quiz'&&focusMode?'true':undefined}><a className="skip-link" href="#main-content">Skip to content</a>
 {welcome?<header className="welcome-header">{brand}</header>:<><aside id="main-navigation" className={'sidebar '+(mobileMenu?'mobile-open':'')}>{brand}<div className="sidebar-label">COURSES</div><nav aria-label="Main navigation">{[[LayoutGrid,'dashboard','Overview'],[BookOpen,'learn','Study library'],[Bookmark,'saved','Saved for later'],[Trophy,'leaderboard','Leaderboard']].map(([Icon,key,label]:any)=><button key={key} aria-current={view===key?'page':undefined} className={view===key?'active':''} onClick={()=>navigate(key)}><Icon size={18}/><span className="nav-label">{label}</span>{key==='saved'&&<small className="saved-count">{bookmarks.length}</small>}</button>)}</nav><div className="sidebar-bottom"><div className="mini-card"><span className="status-dot"/>AP Human Geography<p>{courses.length} units · {courses.reduce((total:number,c:any)=>total+c.count,0)} practice questions</p></div><button className="profile-button" onClick={()=>{setMobileMenu(false);setProfileOpen(true);}}><Avatar avatar={profile?.avatar} photoUrl={profile?.photoUrl}/><span>{profile?.name}<small>Your profile & settings</small></span><Settings2 size={16}/></button><a href={signOut} target="_top" className="signout"><LogOut size={14}/>Sign out</a></div></aside><header className="mobile-header"><button className="icon-btn" aria-label={mobileMenu?"Close navigation":"Open navigation"} aria-expanded={mobileMenu} aria-controls="main-navigation" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button>{brand}</header></>}
 {mobileMenu&&<button className="nav-scrim" aria-label="Close navigation" onClick={()=>setMobileMenu(false)}/>}<main id="main-content" inert={mobileMenu} tabIndex={-1} className={welcome?'welcome-main':'main-content'}>
 <OnlinePresence key={boot?.userKey||'guest'} userKey={boot?.userKey}/>
{signed&&profile&&!mobileMenu&&['dashboard','learn','saved','leaderboard'].includes(view)&&<nav className="mobile-study-nav" aria-label="Study shortcuts">
  {([[LayoutGrid,'dashboard','Overview'],[BookOpen,'learn','Library'],[Bookmark,'saved','Saved'],[Trophy,'leaderboard','Ranks']] as const).map(([Icon,key,label])=>
   <button key={key} type="button" aria-current={view===key?'page':undefined} onClick={()=>{if(view!==key)navigate(key);}}><Icon size={19} aria-hidden="true"/>{label}</button>)}
 </nav>}
 {error&&<div className="error" role="alert">{error}<button className="btn quiet" onClick={()=>task(refresh)}><RotateCcw size={14}/>Retry</button><button className="icon-btn" onClick={()=>setError('')} aria-label="Dismiss error"><X size={16}/></button></div>}
 {welcome&&view!=='quiz'?<section className="welcome page-enter"><div className="welcome-copy"><div className="eyebrow"><span className="status-dot"/>AP HUMAN GEOGRAPHY</div><h1>AP Human<br/><em>Geography.</em></h1><p className="intro">Understand the concepts. Practice with clear explanations, then test what you know.</p><div className="welcome-challenge"><Trophy size={15}/><b>50-question challenges</b><span>· Study or Test</span></div><div className="welcome-buttons">{signed?<button className="btn primary" onClick={()=>setProfileOpen(true)}>Set up your profile<ArrowRight size={18}/></button>:signLink}{!signed&&<button className="btn secondary" disabled={busy} onClick={()=>task(async()=>setActive(await api('guest',{})))}><Zap size={17}/>Try as guest<ArrowRight size={17}/></button>}<a href="/tools" className="btn quiet"><BookOpen size={17}/>Study Tools<ArrowRight size={16}/></a></div><p className="welcome-note"><ShieldCheck size={15}/>{signed?'Choose a name and a photo to get started.':'Save your progress with ChatGPT, or try 10 questions as a guest.'}</p><div className="welcome-metrics"><div><strong>{courses.reduce((n:number,c:any)=>n+c.count,0)}</strong><span>practice questions</span></div><div><strong>{courses.length}</strong><span>units to explore</span></div><div><strong>100</strong><span>maximum per session</span></div></div></div><CoursePreview courses={courses}/></section>:null}
 {signed&&profile&&view==='dashboard'&&<section className="page-enter overview-page"><div className="page-title"><div><h1>Study Overview</h1><p>Track your progress and choose what to study next.</p></div></div><div className="stats-grid"><article><span className="stat-icon"><Target size={18}/></span><div><span>Overall accuracy</span><strong>{totals.total?percent(totals.correct,totals.total)+'%':'—'}</strong><small>{totals.correct} / {totals.total} questions correct</small></div></article><article><span className="stat-icon"><CheckCircle2 size={18}/></span><div><span>Sessions completed</span><strong>{totals.attempts}</strong><small>Across your courses</small></div></article><article><span className="stat-icon"><Bookmark size={18}/></span><div><span>Saved for later</span><strong>{bookmarks.length}</strong><small>Bookmarked questions</small></div><button className="icon-btn" aria-label="View saved questions" onClick={()=>navigate('saved')}><ArrowUpRight size={19}/></button></article></div>
 {boot.active&&<div className="resume-card"><button className="resume-banner" onClick={()=>task(async()=>{const resumed=await api('sessions/'+boot.active.id);setActive(resumed);if(resumed.done)await refresh();})}><span><Pause size={19}/><b>You have a session in progress</b><span>{nameOf(boot.active.moduleId)} · saved to your account</span></span><strong>Resume<ArrowRight size={17}/></strong></button><button className="resume-quit" disabled={busy} onClick={()=>setQuitPrompt(boot.active)}>Quit</button></div>}
 <div className="overview-shortcuts"><button className="feature-tile" onClick={()=>openStudy(resumeStudyCourse?.id||studyUnit)}><div className="tiny-icon violet"><BookOpen size={20}/></div><div><h3>{resumeStudyCourse?'Continue flashcards':'Key terms & flashcards'}</h3><p>{resumeStudyCourse?nameOf(resumeStudyCourse.id)+' · Pick up where you left off.':'Review the terms and see how each idea works.'}</p></div><ArrowUpRight size={22}/></button><button className="feature-tile" onClick={()=>navigate('leaderboard')}><div className="tiny-icon amber"><Trophy size={20}/></div><div><h3>Unit leaderboards</h3><p>Compare your results in Study or Test mode.</p></div><ArrowUpRight size={22}/></button></div>
 <section className="challenge-banner"><div className="challenge-counts"><span><b>50</b><small>QUESTIONS</small></span></div><div className="challenge-banner-copy"><span className="eyebrow"><Trophy size={13}/>LEADERBOARD CHALLENGE</span><h2>Try a ranked session</h2><p>Study and Test modes both count toward your unit’s leaderboard.</p></div><button className="btn secondary" onClick={()=>navigate('leaderboard')}>View leaderboards<ArrowRight size={16}/></button></section><div className="section-title"><div><h2>Your courses</h2><p>Start a quiz or review the key concepts.</p></div><span className="pill">{courses.length} UNITS</span></div><div className="course-grid">{courses.map((c:any,i:number)=>{const stat=statsFor(c.id),Icon=courseIcon(c.icon);return <article key={c.id} className={'course-card '+c.color}><div className="course-top"><span className="course-icon"><Icon size={29}/></span><span className="course-code">{c.code}</span><span className="card-art"><Icon strokeWidth={.5}/></span></div><div className="course-body"><div className="course-meta"><span>{c.count} practice questions</span><span>4 choices each</span></div><h2>{c.title}</h2><p>{c.description}</p><p className={'course-scope '+(c.provenance==='framework'?'framework':'')}>{c.scopeNote}</p><div className="topic-chips">{c.topics.map((x:string)=><span key={x}>{x}</span>)}</div><div className="course-progress"><span>{stat.attempts?`${stat.avg}% average score`:'No sessions yet'}</span><span>{stat.attempts} attempts</span></div><div className="course-track"><i style={{width:stat.avg+'%'}}/></div><div className="course-actions"><button className="btn course-start" onClick={()=>{setSetup(c);setCount(LEADERBOARD_QUESTION_COUNT)}}>Start studying<ArrowRight size={18}/></button><button className="course-learn-link" onClick={()=>openStudy(c.id)}><BookOpen size={15}/>Study library</button></div><button className="course-board-link" onClick={()=>openBoard(c.id)}><Trophy size={14}/>{c.code} leaderboard<span>50 questions<ArrowUpRight size={13}/></span></button></div></article>})}</div>{attempts.length>0&&<section className="history"><div className="section-title"><h2>Recent sessions</h2><span>YOUR LAST 5</span></div>{attempts.slice(0,5).map((a:any)=>{const course=courses.find((c:any)=>c.id===a.moduleId),Icon=courseIcon(course?.icon);return <button key={a.id} onClick={()=>task(async()=>{const s=await api('sessions/'+a.id);setSession(s);setView('results');})}><span className={'tiny-icon '+(course?.color||'violet')}><Icon size={18}/></span><div><b>{nameOf(a.moduleId)} · {a.mode==='exam'?'Test':'Study'}</b><small>{new Date(a.completedAt).toLocaleDateString()} · {time(a.elapsedMs)}</small></div><strong>{percent(a.correct,a.total)}%<small>{a.correct}/{a.total}</small></strong><ChevronRight size={17}/></button>})}</section>}</section>}
 
 {view==='quiz'&&session&&!session.done&&q&&<section className={'quiz-page page-enter'+(focusMode?' quiz-focus':'')}><div className="quiz-top"><button className="btn quiet" disabled={busy} onClick={()=>{if(signed){navigate('dashboard');task(refresh);}else{setView('welcome');setSession(null);}}}><ArrowLeft size={16}/>{signed?'Save & exit':'Exit sample'}</button><button type="button" className="btn secondary" aria-pressed={focusMode} onClick={()=>setFocusMode(!focusMode)}>{focusMode?'Exit full screen':'Full screen'}</button><div className="pill">{session.guest?'10-QUESTION GUEST SAMPLE':`${nameOf(session.moduleId)} · ${session.mode==='learn'?'STUDY MODE':'TEST MODE'}`}</div>{session.deadline?<span className={'timer '+(session.deadline-now<300000?'urgent':'')} role="timer" aria-label={Math.max(0,Math.ceil((session.deadline-now)/60000))+' minutes remaining'}><Clock3 size={18}/><span><b>{time(Math.ceil(Math.max(0,session.deadline-now)/1000)*1000)}</b><small>TIME LEFT</small></span></span>:<span className="muted"><Clock3 size={15}/>Untimed</span>}</div>{!session.guest&&<div className={'ranked-session-strip '+(session.total===LEADERBOARD_QUESTION_COUNT&&session.timeLimitMs===LEADERBOARD_TIME_MS?'ranked':'practice')}><Trophy size={15}/><span>{session.total===LEADERBOARD_QUESTION_COUNT&&session.timeLimitMs===LEADERBOARD_TIME_MS?'50-question challenge · Your last answer finishes the session. The timer keeps running if you leave.':session.total===50?'Earlier practice session · Start a new 50-question challenge to qualify.':'Practice session · Choose the 50-question challenge to join this quiz’s leaderboard.'}</span></div>}<div className="quiz-progress"><span>Question <b>{index+1}</b> of {session.total}</span><span>{session.answered} answered</span></div><div className="track" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={session.total} aria-valuenow={session.answered}><i style={{width:percent(session.answered,session.total)+'%'}}/></div><div className="quiz-layout"><article className="question-card" key={q.id}><div className="question-meta"><span>{q.topic}</span>{session.adaptive&&<span className="difficulty-tag"><Sparkles size={12}/>{q.difficultyLabel}</span>}<button className={'btn quiet save-btn '+(bookmarks.some((b:any)=>b.id===q.id)?'saved':'')} onClick={()=>bookmark(q,session.moduleId)} disabled={busy}><Bookmark size={17}/>{bookmarks.some((b:any)=>b.id===q.id)?'Saved':'Save for later'}</button></div><h1 id="question-heading" tabIndex={-1}>{q.prompt}</h1><Visual q={q}/><div className="answers" role="group" aria-labelledby="question-heading">{q.choices.map((text:string,i:number)=>{let state='';if(q.correct!==undefined){if(i===q.correct)state='correct';else if(i===q.selected)state='incorrect';}return <button key={i} className={`answer ${choice===i?'selected':''} ${state}`} aria-pressed={choice===i} aria-keyshortcuts={'ABCD'[i]+' '+(i+1)} onClick={()=>setChoice(i)} disabled={q.selected!==null||busy}><span className="letter">{'ABCD'[i]}</span><span>{text}</span>{state==='correct'?<CheckCircle2 size={20}/>:choice===i?<span className="choice-dot"/>:null}</button>})}</div><p className="keyboard-tip">{q.selected===null?<>Choose with <kbd>1–4</kbd> or <kbd>A–D</kbd> · <kbd>Enter</kbd> to check</>:<><kbd>Enter</kbd> to {index<session.total-1?'continue':'finish'}</>}</p>{(hint||q.hintRevealed)&&<div className="hint" role="status"><Lightbulb size={19}/><p>{q.hint}</p></div>}{q.explanation&&<div className={'feedback '+(q.selected===q.correct?'right':'wrong')}><strong>{q.selected===q.correct?'You’ve got it.':'A useful distinction to remember.'}</strong><p>{q.explanation}</p><a href={q.sourceUrl} target="_blank" rel="noopener noreferrer">{q.sourceLabel}<ArrowUpRight size={13}/></a></div>}{session.adaptive&&q.selected!==null&&index===session.answered-1&&session.answered<session.total&&<div className="adaptive-feedback" role="status"><Sparkles size={16}/><div><b>Next: {session.items[session.answered]?.difficultyLabel}</b><p>{session.adaptive.lastCorrect?(session.items[session.answered]?.difficulty>q.difficulty?'You made that connection. Try the next step.':'Keep building with the next available question.'):(session.items[session.answered]?.difficulty<q.difficulty?'Let’s reinforce the idea with a smaller step.':'Let’s reinforce the idea with the closest remaining question.')}</p></div></div>}<div className="question-actions">{session.mode==='learn'?q.selected===null?<div className="hint-tools"><button className="btn quiet" disabled={busy||hint||!!q.hintRevealed} onClick={showStudyHint}><Lightbulb size={16}/>Hint</button></div>:<span className="muted">Connect the answer with the explanation.</span>:<span className="muted"><ShieldCheck size={15}/>Feedback after finishing</span>}{q.selected===null?<button className="btn primary" data-quiz-primary aria-keyshortcuts="Enter" disabled={choice===null||busy} onClick={answer}>{busy?<LoaderCircle size={17} className="spin"/>:<Check size={17}/>}{session.mode==='learn'?'Check answer':'Submit answer'}</button>:index<session.total-1?<button className="btn primary" data-quiz-primary aria-keyshortcuts="Enter" disabled={busy} onClick={advanceQuestion}>Next question<ArrowRight size={17}/></button>:<button className="btn primary" data-quiz-primary aria-keyshortcuts="Enter" disabled={busy} onClick={advanceQuestion}>Finish & see results<ArrowRight size={17}/></button>}</div></article>{!session.guest&&<aside className="question-map"><h3>{session.adaptive?'Adaptive Study':'Your session'}</h3><p>{session.adaptive?'Answer in order. Revisit any completed question.':'Jump to a question.'}</p><div>{session.items.map((x:any,i:number)=><button aria-label={`Question ${i+1}${x.selected!==null?', answered':''}`} key={x.id} aria-current={index===i?'step':undefined} className={`${index===i?'current':''} ${x.selected!==null?'answered':''}`} disabled={busy||!!session.adaptive&&i>session.answered} onClick={()=>setIndex(i)}>{i+1}</button>)}</div><span><i/>Answered <i className="empty-dot"/>Unanswered</span><button className="btn secondary" onClick={()=>setFinishPrompt(true)}>Finish session</button></aside>}</div></section>}
 {signed&&profile&&view==='results'&&session&&!session.guest&&<section className="results-page page-enter"><div className="topline"><span>SESSION COMPLETE · {nameOf(session.moduleId)}</span><button className="btn quiet" onClick={()=>navigate('dashboard')}><Home size={16}/>Dashboard</button></div><div className="result-hero"><div className="result-emblem"><Target size={32}/></div><div className="eyebrow">{session.timedOut?'TIME’S UP · PROGRESS SAVED':'ONE MORE STEP FORWARD'}</div><h1>{percent(session.score,session.total)}<span>%</span></h1><p>{session.score} correct out of {session.total} · {time(session.elapsedMs)} total time</p><div className="button-row"><button className="btn primary" onClick={()=>{setSetup(courses.find((c:any)=>c.id===session.moduleId)||courses[0]);setAdaptive(!!session.adaptive);setCount(Math.min(session.total,(courses.find((c:any)=>c.id===session.moduleId)||courses[0]).count,100));setMode(session.mode);setTimed(!!session.deadline&&session.total!==50);setMinutes(session.timeLimitMs?Math.round(session.timeLimitMs/60000):60);}}>Start a fresh session<RotateCcw size={17}/></button><button className="btn secondary" onClick={()=>navigate('saved')}><Bookmark size={16}/>Saved questions</button></div></div><div className={'result-ranking '+(session.leaderboard?.eligible?'qualified':'')}><Trophy size={23}/><div><b>{session.leaderboard?.eligible?'Your result qualifies for this quiz’s leaderboard.':session.total!==50?'Practice complete. Choose the 50-question challenge to compete.':session.timedOut?'Time’s up. Your progress is saved for review.':session.leaderboard?.status==='timer'?'This earlier session did not use the required 60-minute timer.':'Answer all 50 within the 60-minute limit to qualify.'}</b><p>{session.leaderboard?.eligible?'Your best 50-question result appears on '+nameOf(session.moduleId)+'’s board.':'Your score still counts toward your personal study statistics.'}</p></div>{session.moduleId!=='sample'&&<button className="btn secondary" onClick={()=>openBoard(session.moduleId)}>View leaderboard<ArrowRight size={15}/></button>}</div><SessionReviewPlan key={session.id} sessionId={session.id} items={session.items} onPractice={session.moduleId==='sample'?undefined:()=>void task(async()=>{setActive(await api('sessions',{moduleId:session.moduleId,count:10,mode:'learn',adaptive:true,reviewSessionId:session.id}));await refresh();})} busy={busy} onStudy={()=>openStudy(session.moduleId==='sample'?'unit2':session.moduleId)}/><div className="section-title"><div><h2>Review answers</h2><p>Review your session, including skipped questions.</p></div><select aria-label="Filter review" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All questions</option><option value="missed">Missed & unanswered</option></select></div><div className="review-list">{session.items.filter((x:any)=>filter==='all'||x.selected!==x.correct).map((x:any,i:number)=><details key={x.id}><summary><span className={'review-status '+(x.selected===x.correct?'right':'wrong')}>{x.selected===x.correct?<Check size={17}/>:<X size={17}/>}</span><span>{x.prompt}</span><ChevronRight size={18}/></summary><div>{<Visual q={x}/>}<p className="muted">Your answer: {x.selected===null?'Unanswered':x.choices[x.selected]}</p><p><b>Correct answer:</b> {x.choices[x.correct]}</p><p>{x.explanation}</p><a className="source-link" href={x.sourceUrl} target="_blank" rel="noopener noreferrer">{x.sourceLabel}<ArrowUpRight size={13}/></a><button className="btn quiet" onClick={()=>bookmark(x,session.moduleId)}><Bookmark size={16}/>{bookmarks.some((b:any)=>b.id===x.id)?'Remove bookmark':'Save for later'}</button></div></details>)}</div></section>}
 {signed&&profile&&view==='saved'&&<section className="page-enter"><div className="eyebrow">YOUR PERSONAL ARCHIVE</div><div className="page-title"><div><h1>Saved for Later</h1><p>Give difficult questions a second look.</p></div><span className="pill">{bookmarks.length} SAVED</span></div><div className="filter-row"><div className="segmented">{['all',...courses.map((c:any)=>c.id)].map(x=><button key={x} className={filter===x?'active':''} onClick={()=>setFilter(x)}>{x==='all'?'All units':nameOf(x)}</button>)}</div><div className="search" role="search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search saved questions" placeholder="Search saved questions"/>{search&&<button type="button" className="search-clear" aria-label="Clear search" onClick={()=>{setSearch('');setFlash(0);setFlipped(false);}}><X size={15}/></button>}</div></div>{savedQuestions.length?<div className="saved-grid">{savedQuestions.map((b:any)=><article key={b.id}><div className="question-meta"><span>{nameOf(b.moduleId)} · {b.question.topic}</span><button className="icon-btn saved" aria-label="Remove bookmark" onClick={()=>bookmark(b.question,b.moduleId)}><Bookmark size={19}/></button></div><h3>{b.question.prompt}</h3><button className="btn secondary" onClick={()=>{setFlipped(false);setReview(b.question)}}>Study this question<ArrowRight size={16}/></button></article>)}</div>:<div className="empty"><Bookmark size={34}/><h2>{query||filter!=='all'?'No matching questions':'No saved questions'}</h2><p>{query||filter!=='all'?'Try another search or clear the filters to see your saved questions.':'Save questions during a quiz to review them here.'}</p><button className="btn secondary" onClick={()=>{if(query||filter!=='all'){setFilter('all');setSearch('');}else navigate('dashboard');}}>{query||filter!=='all'?'Clear filters':'Explore your courses'}<ArrowRight size={16}/></button></div>}</section>}
 {signed&&profile&&view==='learn'&&<section className="page-enter"><div className="eyebrow">STUDY LIBRARY</div><div className="page-title"><div><h1>Study Library</h1><p>Practice the 50 core cards or go back to the ones you marked.</p></div></div><div className="filter-row"><div className="segmented">{courses.map((c:any)=><button key={c.id} className={studyUnit===c.id?'active':''} onClick={()=>openStudy(c.id)}>{c.code}</button>)}</div><div className="search" role="search"><Search size={17}/><input value={search} onChange={e=>{setSearch(e.target.value);resetFlashPosition()}} aria-label="Search a term or concept" placeholder="Search a term or concept"/>{search&&<button type="button" className="search-clear" aria-label="Clear search" onClick={()=>{setSearch('');resetFlashPosition();}}><X size={15}/></button>}</div></div>{query&&<p className="search-summary" role="status">{libraryQuestions.length} question{libraryQuestions.length===1?'':'s'} · {filteredTerms.length} term{filteredTerms.length===1?'':'s'} match “{search.trim()}”</p>}{!studyLoading&&!libraryError&&library.length>0&&<div className="study-deck-tools">
 <div className="study-deck-summary" role="status"><b>{reviewOnly?libraryQuestions.length+' marked '+(libraryQuestions.length===1?'card':'cards'):libraryQuestions.length===library.length?library.length+' core cards':libraryQuestions.length+' of '+library.length+' cards'}</b><span>{studyTopic==='all'?libraryTopics.length+' topics in this unit':studyTopic}</span></div>
 <div className="study-deck-controls">
  <label className="study-topic-filter"><span>Flashcard topic</span><select aria-label="Filter flashcards by topic" value={studyTopic} onChange={event=>{setStudyTopic(event.target.value);resetFlashPosition();}}><option value="all">All topics</option>{libraryTopics.map(topic=><option key={topic} value={topic}>{topic}</option>)}</select></label>
  <button type="button" className="btn secondary study-shuffle" disabled={libraryQuestions.length<2} onClick={shuffleStudyDeck}><Shuffle size={16}/>Shuffle</button>
  <button type="button" className="btn secondary study-review-filter" aria-pressed={reviewOnly} onClick={()=>{setReviewOnly(!reviewOnly);setReviewFlash(0);setFlipped(false);}}><Flag size={15}/>Review list<span>{markedCount}</span></button>
 </div>
 <div className="study-known-summary">
  <div><strong>{knownCount} of {library.length} marked known</strong><progress aria-label="Cards marked known" value={knownCount} max={library.length}/></div>
  <button type="button" className="btn secondary" disabled={nextUnlearned<0}
   onClick={()=>selectStudyCard((flashPosition+nextUnlearned+1)%libraryQuestions.length)}>Next unlearned card</button>
 </div>
</div>}
{studyLoading?<StudyLibrarySkeleton/>:libraryError?<div className="board-error" role="alert"><p>{libraryError}</p><button className="btn secondary" onClick={()=>setStudyRevision(n=>n+1)}>Try again<RotateCcw size={15}/></button></div>:libraryQuestions.length>0?<><StudyFlashcards
 key={studyUnit}
 question={flashQuestion}
 position={flashPosition}
 total={libraryQuestions.length}
 unitLabel={libraryCourse?nameOf(studyUnit)+' · '+libraryCourse.title:'Study Library'}
 flipped={flipped}
 saved={bookmarks.some((b:any)=>b.id===flashQuestion.id)}
 marked={reviewSet.has(flashQuestion.id)}
 topicIndex={libraryTopics.indexOf(flashQuestion.topic)}
 known={knownSet.has(flashQuestion.id)}
 onKnown={toggleKnown}
 reviewOnly={reviewOnly}
 busy={busy}
 error={error}
 onSelect={selectStudyCard}
 onReview={toggleReviewCard}
 onFlip={()=>setFlipped(value=>!value)}
 onSave={()=>bookmark(flashQuestion,studyUnit)}
 /><div className="library-hint"><Lightbulb size={18}/><p>Try an answer before flipping. Use ↑ or ↓ to flip and ← or → to move between cards.</p></div></>:<div className="empty study-deck-empty">{reviewOnly?<Flag/>:<Search/>}<h2>{reviewOnly&&!markedCount?'Your review list is empty':'No matching flashcards'}</h2><p>{reviewOnly&&!markedCount?'Flip a flashcard and choose Review again to add it here.':'Try another topic or search term.'}</p><button className="btn secondary" onClick={()=>{if(reviewOnly&&!markedCount){setReviewOnly(false);setFlipped(false);}else{setStudyTopic('all');setSearch('');resetFlashPosition();}}}>{reviewOnly&&!markedCount?'Back to all cards':'Clear filters'}<RotateCcw size={15}/></button></div>}{curriculum&&<section className="unit3a-guide"><div className="unit3a-guide-intro"><span className="tiny-icon violet"><BookOpen size={22}/></span><div><span className="eyebrow">{curriculum.provenance==='framework'?'AP COURSE FRAMEWORK':'YOUR CLASS LEARNING TARGETS'}</span><h2>Unit overview</h2><p>{curriculum.summary}</p><div className="unit3a-source-links">{curriculum.sources.map((source:any)=><a key={source.key} href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<ArrowUpRight size={13}/></a>)}</div></div></div><details className="unit3a-targets"><summary>What to know across the unit<span>{curriculum.sections.length} TOPICS<ChevronRight size={17}/></span></summary><div className="unit3a-target-grid">{curriculum.sections.map((section:any)=><article key={section.id}><h3>{section.title}</h3><p>{section.takeaway}</p><ul>{section.concepts.map((concept:string)=><li key={concept}>{concept}</li>)}</ul><a className="source-link" href={section.sourceUrl} target="_blank" rel="noopener noreferrer">{curriculum.provenance==='framework'?'View AP topic':'View the class objective'}<ArrowUpRight size={13}/></a></article>)}</div></details></section>}<section className="term-guide"><div className="section-title"><div><h2>Key terms & distinctions</h2><p>{curriculum?.provenance==='framework'?'Use the AP concepts to separate similar ideas.':'Use your class definitions to separate similar ideas.'}</p></div><span>{filteredTerms.length} {query?'MATCHES':'ENTRIES'}</span></div>{filteredTerms.map(t=><details key={t.id}><summary>{t.name}<ChevronRight size={16}/></summary><div><p>{t.definition}</p>{t.example&&<p><b>Example:</b> {t.example}</p>}{t.contrast&&<p className="muted">{t.contrast}</p>}<a className="source-link" href={t.sourceUrl} target="_blank" rel="noopener noreferrer">Open source<ArrowUpRight size={13}/></a>{t.verificationUrl&&<a className="source-link definition-reference" href={t.verificationUrl} target="_blank" rel="noopener noreferrer">Definition reference<ArrowUpRight size={13}/></a>}</div></details>)}{!filteredTerms.length&&<p className="search-empty">No matching terms. Try a broader word.</p>}</section>{studyUnit==='unit2'&&<div className="source-figures"><h2>Your class diagrams</h2>{[['class-dtm.jpg','Demographic transition model'],['class-pyramids.jpg','Population pyramids'],['class-zelinsky.jpg','Zelinsky migration model']].map(([src,title])=><details key={src}><summary>{title}<ChevronRight size={16}/></summary><img src={'/figures/'+src} alt={title+' from the class slides'}/></details>)}</div>}</section>}
 {signed&&profile&&view==='leaderboard'&&<Leaderboard key={boot.progressEpoch?.id} courses={courses} selectedUnit={leaderUnit} onSelectUnit={setLeaderUnit} onStart={rankedSetup}/>}
 <SiteFooter questionCount={courses.reduce((n:number,c:any)=>n+c.count,0)}/>
 </main>
 <button className="floating-help" onClick={()=>{setMobileMenu(false);setHandbook(true);}} aria-label="Open platform handbook" aria-haspopup="dialog" title="Platform handbook"><HelpCircle size={23}/></button>
 {handbookModal}
 {(profileOpen||signed&&!profile)&&<Modal dismissible={!!profile&&!profileSaving} title={profile?'Edit profile':'Create your profile'} onClose={()=>{if(profile&&!profileSaving)setProfileOpen(false)}}><ProfileEditor profile={profile} onSaving={setProfileSaving} onSaved={next=>{setBoot((before:any)=>({...before,profile:next}));setProfileOpen(false);setProfileSaving(false);setView(session?.done?'results':'dashboard');setToast('Profile saved');void refresh().catch(()=>{});}}/></Modal>}
 {setup&&<Modal error={error} title="Quiz setup" onClose={()=>setSetup(null)} wide><div className={'setup-course '+setup.color}><span className="tiny-icon"><SetupIcon size={23}/></span><div><span className="eyebrow">{setup.code} · {setup.count} QUESTION BANK</span><h3>{setup.title}</h3></div></div><p className="unit3a-setup-note"><BookOpen size={15}/>{setup.count} focused questions. {setup.scopeNote}.</p><div className="setup-grid"><div className="setup-quantity"><div className="setup-count"><label htmlFor="count">How many questions?</label><input id="count" aria-label="Question count" type="number" min="1" max={maxCount} value={count} onChange={e=>setCount(Number(e.target.value))}/></div><div className="question-presets" aria-label="Session length presets">{countPresets.map(n=><button key={n} aria-pressed={count===n} className={count===n?'selected':''} onClick={()=>setCount(n)}><strong>{n}</strong><span>{n===50?<><Trophy size={12}/>Leaderboard</>:n===10?'Quick check':n===25?'Practice':'Full practice'}</span></button>)}</div><input className="slider" aria-label="Question count slider" type="range" min="1" max={maxCount} value={count} onChange={e=>setCount(Number(e.target.value))}/><div className="range-labels"><span>1 · quick check</span><span>{maxCount} · full practice</span></div><div className={'setup-eligibility '+(count===LEADERBOARD_QUESTION_COUNT?'qualifies':'')} role="status"><Trophy size={19}/><div><b>{count===LEADERBOARD_QUESTION_COUNT?'50-question leaderboard challenge':'Practice session · not leaderboard eligible'}</b><p>{count===LEADERBOARD_QUESTION_COUNT?'Study and Test both qualify for '+setup.code+'’s board. Study hints are allowed.':'Choose 50 questions to compete. Other lengths still save your personal progress.'}</p></div>{count!==50&&<button className="btn quiet" onClick={()=>setCount(50)}>Choose 50<ArrowRight size={14}/></button>}</div></div><div className="setup-options"><span className="field-label">Choose your approach</span><div className="mode-options">{[['learn','Study','Hints & feedback as you go',BookOpen],['exam','Test','Feedback after you finish',Target]].map(([key,label,text,Icon]:any)=><button key={key} aria-pressed={mode===key} className={mode===key?'selected':''} onClick={()=>setMode(key)}><Icon size={20}/><b>{label}</b><small>{text}</small></button>)}</div>{mode==='learn'&&<div className="adaptive-setting"><div><span className="tiny-icon"><Sparkles size={19}/></span><div><b>Adaptive Study</b><p>Correct answers move toward application. A miss brings a simpler check, when available.</p><small>Your question set stays balanced across topics.</small></div></div><button role="switch" aria-checked={adaptive} aria-label="Adaptive Study" className={'switch '+(adaptive?'on':'')} onClick={()=>setAdaptive(!adaptive)}><span/></button></div>}{isRankedSetup?<div className="fixed-time-card"><span className="fixed-time-icon"><LockKeyhole size={21}/></span><div><span className="eyebrow">LEADERBOARD TIMING · FIXED</span><strong>{LEADERBOARD_TIME_MINUTES}<small>minutes</small></strong><p>Starts when you begin. Saving, leaving, or refreshing does not pause the clock. Your 50th answer finishes automatically.</p></div><Clock3 size={27}/></div>:<><div className="timer-setting"><div><Clock3 size={19}/><div><b>Timed mode</b><small>Optional for this practice session.</small></div></div><button role="switch" aria-checked={timed} aria-label="Timed mode" className={'switch '+(timed?'on':'')} onClick={()=>setTimed(!timed)}><span/></button></div>{timed&&<label className="minutes field-label">Time limit<input aria-label="Time limit in minutes" type="number" min="1" max="180" value={minutes} onChange={e=>setMinutes(Number(e.target.value))}/><span>minutes</span></label>}</>}</div></div><div className="setup-footer"><p className="fine"><Sparkles size={14}/>Questions and choices are shuffled. Unseen material comes first.</p><button className="btn primary full" disabled={busy||!Number.isInteger(count)||count<1||count>maxCount||!isRankedSetup&&timed&&(!Number.isInteger(minutes)||minutes<1||minutes>180)} onClick={start}>{busy?<LoaderCircle size={17} className="spin"/>:<ArrowRight size={17}/>}{isRankedSetup?<>Begin challenge · 50 questions</>:<>Start quiz · {count} questions</>}</button></div></Modal>}
 {gate&&<Modal error={error} title="Your next chapter starts here" onClose={()=>setGate(false)}><div className="gate-art"><Sparkles size={36}/></div><h3 className="gate-title">{session?.guest&&session.done?'10 questions. A strong first step.':'Keep everything you learn.'}</h3><p className="muted">Sign in with ChatGPT to unlock your results, full quizzes, saved questions, and the leaderboard.</p>{signLink}<ul className="gate-benefits"><li><Check size={15}/>Your own profile and study history</li><li><Check size={15}/>Up to 100 questions from any unit</li><li><Check size={15}/>Bookmarks, study library, and rankings</li></ul></Modal>}
 {quitPrompt&&<Modal title="Quit this session?" error={error} onClose={()=>{if(!busy)setQuitPrompt(null);}} dismissible={!busy}><p className="muted">Discard this unfinished session. It won’t count as an attempt or change your scores, accuracy, or leaderboard results.</p><div className="button-row"><button className="btn primary" disabled={busy} onClick={()=>setQuitPrompt(null)}>Keep session</button><button className="btn quiet" disabled={busy} onClick={quit}>Quit session</button></div></Modal>}
 {finishPrompt&&<Modal error={error} title="Finish this session?" onClose={()=>setFinishPrompt(false)}><p className="muted">You’ve answered {session.answered} of {session.total} questions. Any unanswered questions count as incorrect.</p>{session.total===50&&session.answered<50&&<div className="finish-ranking-warning"><Trophy size={18}/><p>Answer all 50 before the 60-minute timer ends to qualify. Your last answer finishes automatically.</p></div>}<div className="button-row"><button className="btn secondary" onClick={()=>setFinishPrompt(false)}>Keep studying</button><button className="btn primary" onClick={end} disabled={busy}>Finish & see results<ArrowRight size={16}/></button></div></Modal>}
 {review&&<Modal error={error} title="Give this one another look" onClose={()=>{setReview(null);setFlipped(false)}} wide><span className="pill">{review.topic}</span><h3 className="review-prompt">{review.prompt}</h3><Visual q={review}/>{!flipped?<button className="btn primary" onClick={()=>setFlipped(true)}>Reveal answer<ArrowRight size={17}/></button>:<div className="feedback right"><strong>{review.choices[review.answer]}</strong><p>{review.explanation}</p><a className="source-link" href={review.sourceUrl} target="_blank" rel="noopener noreferrer">{review.sourceLabel}<ArrowUpRight size={14}/></a></div>}</Modal>}
 {toast&&<div className="toast" role="status"><CheckCircle2 size={18}/>{toast}</div>}
 {busy&&<div className="network-indicator" role="status"><LoaderCircle className="spin" size={15}/>Updating…</div>}
 </div>;
}
