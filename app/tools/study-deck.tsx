'use client';

import {useEffect,useMemo,useState} from 'react';
import {ChevronDown,Search,Shuffle,SlidersHorizontal} from 'lucide-react';
import StudyFlashcards from '../study-flashcards';
import type {Question} from '../../lib/courses';
import {readStudyPlace,restoreStudyPlace,saveStudyPlace,readStudyReview,writeStudyReview} from '../../lib/study-place';

type Props={title:string;unit:string;studyKey:string;questions:Question[];savedIds?:string[]};
type Queue='all'|'unlearned'|'review'|'saved';
export default function StudyDeck({title,unit,studyKey,questions,savedIds}:Props){
 const [deck,setDeck]=useState(questions),[topic,setTopic]=useState('all'),[position,setPosition]=useState(0);
 const [revealedId,setRevealedId]=useState<string|null>(null),[queue,setQueue]=useState<Queue>('all'),[filter,setFilter]=useState('');
 const [known,setKnown]=useState<string[]>([]),[review,setReview]=useState<string[]>([]),[saved,setSaved]=useState(savedIds??[]);
 const [restored,setRestored]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const knownKey=studyKey+':known';
 useEffect(()=>{
  const place=restoreStudyPlace(questions,readStudyPlace(studyKey,unit));
  setDeck(place.questions);setTopic(place.topic);setPosition(place.position);
  setKnown(readStudyReview(knownKey,unit)??[]);setReview(readStudyReview(studyKey,unit)??[]);setRestored(true);
 },[questions,studyKey,knownKey,unit]);
 const needle=filter.trim().toLowerCase();
 const topics=useMemo(()=>[...new Set(questions.map(question=>question.topic))].sort(),[questions]);
 const queueCards=useMemo(()=>deck.filter(q=>{
  switch(queue){
   case 'review':return review.includes(q.id);
   case 'unlearned':return !known.includes(q.id);
   case 'saved':return saved.includes(q.id);
   default:return true;
  }
 }),[deck,queue,review,known,saved]);
 const matches=useMemo(()=>queueCards.filter(q=>(topic==='all'||q.topic===topic)&&(!needle||[q.studyPrompt,q.prompt,q.topic,q.explanation,...q.choices].some(text=>text?.toLowerCase().includes(needle)))),[queueCards,topic,needle]);
 const currentIndex=Math.min(position,Math.max(0,matches.length-1)),question=matches[currentIndex];
 useEffect(()=>{
  if(restored&&question&&queue==='all'&&!needle)saveStudyPlace(studyKey,unit,{questionId:question.id,topic,order:deck.map(q=>q.id)});
 },[restored,question?.id,queue,needle,studyKey,unit,topic,deck]);

 function select(index:number){setPosition(index);setRevealedId(null);setError('');}
 function shuffle(){
  if(matches.length<2)return;
  const order=[...matches];
  for(let i=order.length-1;i>0;i--){
   const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);
   [order[i],order[j]]=[order[j],order[i]];
  }
  if(order[0].id===question?.id)[order[0],order[1]]=[order[1],order[0]];
  const selection=new Set(order.map(q=>q.id));
  let index=0;
  setDeck(deck.map(q=>selection.has(q.id)?order[index++]:q));select(0);
 }
 function mark(key:string,ids:string[],setIds:(ids:string[])=>void){
  if(!question)return;
  const current=new Set(readStudyReview(key,unit)??ids),remove=current.has(question.id);
  if(remove)current.delete(question.id);else current.add(question.id);
  const next=[...current];
  setIds(next);writeStudyReview(key,unit,next);
  if((key===studyKey&&queue==='review'&&remove)||(key===knownKey&&queue==='unlearned'&&!remove))select(currentIndex);
 }
 async function bookmark(){
  if(!question||busy)return;
  const id=question.id,remove=saved.includes(id);
  setBusy(true);setError('');
  try{
   const response=await fetch('/api/bookmarks',{method:remove?'DELETE':'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({moduleId:unit,questionId:id})});
   if(!response.ok)throw Error('Could not update your saved questions. Try again.');
   setSaved(current=>remove?current.filter(item=>item!==id):[...new Set([...current,id])]);
  }catch(error){setError((error as Error).message);}
  finally{setBusy(false);}
 }

 const knownCount=deck.filter(q=>known.includes(q.id)).length;
 const reviewCount=deck.filter(q=>review.includes(q.id)).length;
 const savedCount=deck.filter(q=>saved.includes(q.id)).length;
 const hasFilters=queue!=='all'||topic!=='all'||!!needle;
 let nextUnknown=-1;
 for(let offset=1;offset<matches.length;offset++){
  const index=(currentIndex+offset)%matches.length;
  if(!known.includes(matches[index].id)){nextUnknown=index;break;}
 }
 return <section className="tools-panel tools-cards">
  <div className="tools-panel-heading">
   <div><h2>Flashcards</h2><p aria-live="polite">{matches.length} {hasFilters?'matching ':''}{matches.length===1?'card':'cards'}</p></div>
   <button type="button" className="btn secondary" onClick={shuffle} disabled={matches.length<2}><Shuffle size={16}/>Shuffle</button>
  </div>
  <div className="study-known-summary">
   <div><strong>{knownCount} of {deck.length} marked known</strong><progress aria-label="Cards marked known" max={Math.max(1,deck.length)} value={knownCount}/></div>
   <button type="button" className="btn quiet" disabled={nextUnknown<0} onClick={()=>select(nextUnknown)}>Next unlearned</button>
  </div>
  <div className="tools-deck-queues" role="group" aria-label="Flashcard deck">
   <button type="button" className={'btn '+(queue==='all'?'primary':'quiet')} aria-pressed={queue==='all'} onClick={()=>{setQueue('all');select(0);}}>All <span>{deck.length}</span></button>
   <button type="button" className={'btn '+(queue==='unlearned'?'primary':'quiet')} aria-pressed={queue==='unlearned'} onClick={()=>{setQueue('unlearned');select(0);}}>Unlearned <span>{deck.length-knownCount}</span></button>
   <button type="button" className={'btn '+(queue==='review'?'primary':'quiet')} aria-pressed={queue==='review'} onClick={()=>{setQueue('review');select(0);}}>Review <span>{reviewCount}</span></button>
   {savedIds&&<button type="button" className={'btn '+(queue==='saved'?'primary':'quiet')} aria-pressed={queue==='saved'} onClick={()=>{setQueue('saved');select(0);}}>Saved <span>{savedCount}</span></button>}
  </div>
  <details className="deck-options">
   <summary><SlidersHorizontal size={16} aria-hidden="true"/>Filters{(topic!=='all'||needle)&&<span>On</span>}<ChevronDown size={16} aria-hidden="true"/></summary>
   <div className="tools-deck-controls">
    <label className="study-topic-filter"><span>Topic</span><select value={topic} onChange={event=>{setTopic(event.target.value);select(0);}}><option value="all">All topics</option>{topics.map(value=><option key={value}>{value}</option>)}</select></label>
    <label className="study-topic-filter"><span>Search</span><span className="search tools-search"><Search size={17} aria-hidden="true"/><input type="search" aria-label="Search flashcards" placeholder="Search flashcards" value={filter} onChange={event=>{setFilter(event.target.value);select(0);}}/></span></label>
   </div>
  </details>
  {question?<StudyFlashcards question={question} position={currentIndex} total={matches.length} unitLabel={title} flipped={revealedId===question.id} busy={busy} error={error}
   onSelect={select} onFlip={()=>setRevealedId(value=>value===question.id?null:question.id)} marked={review.includes(question.id)} known={known.includes(question.id)} reviewOnly={queue==='review'} unlearnedOnly={queue==='unlearned'}
   onReview={()=>mark(studyKey,review,setReview)} onKnown={()=>mark(knownKey,known,setKnown)} onSave={savedIds?bookmark:undefined} saved={saved.includes(question.id)}/>
   :<div className="empty tools-empty">
    <h3>{queue==='review'&&!reviewCount?'Nothing marked for review':queue==='unlearned'&&knownCount===deck.length?'All cards marked known':queue==='saved'&&!savedCount?'No saved cards in this deck':'No matching cards'}</h3>
    <button type="button" className="btn secondary" onClick={()=>{setTopic('all');setFilter('');setQueue('all');select(0);}}>Show all cards</button>
   </div>}
  {error&&<p role="alert" className="error">{error}</p>}
 </section>;
}
