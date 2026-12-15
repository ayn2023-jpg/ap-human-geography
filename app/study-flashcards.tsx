'use client';

import {useId,useLayoutEffect,useRef,useState,type KeyboardEvent} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,Bookmark,Check,Flag,Maximize,Minimize,RotateCcw} from 'lucide-react';
import type {Question} from '../lib/courses';
import ConceptCoach from './concept-coach';
import Visual from './question-visual';

type Props = {
 question:Question;
 position:number;
 total:number;
 unitLabel:string;
 flipped:boolean;
 saved?:boolean;
 marked?:boolean;
 known?:boolean;
 onKnown?:()=>void;
 reviewOnly?:boolean;
 unlearnedOnly?:boolean;
 busy:boolean;
 error:string;
 onSelect:(position:number)=>void;
 onFlip:()=>void;
 onSave?:()=>void;
 onReview?:()=>void;
};

export default function StudyFlashcards({question,position,total,unitLabel,flipped,saved,marked,known,onKnown,reviewOnly,unlearnedOnly,busy,error,onSelect,onFlip,onSave,onReview}:Props){
 const [expanded,setExpanded]=useState(false);
 const [inlineHeight,setInlineHeight]=useState(0);
 const dialog=useRef<HTMLDialogElement>(null);
 const card=useRef<HTMLElement>(null);
 const scroll=useRef<HTMLDivElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const launch=useRef<HTMLButtonElement>(null);
 const returnFocus=useRef(false);
 const focusNewCard=useRef(false);
 const focusRevealedCard=useRef(false);
 const stageTitle=useId(),cardTitle=useId(),faceId=useId();

 useLayoutEffect(()=>{
  const stage=dialog.current;
  if(!expanded||!stage){
   if(returnFocus.current){
    returnFocus.current=false;
    launch.current?.focus({preventScroll:true});
   }
   return;
  }
  const overflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  stage.showModal();
  heading.current?.focus({preventScroll:true});
  return ()=>{
   stage.close();
   document.body.style.overflow=overflow;
  };
 },[expanded]);

 useLayoutEffect(()=>{
  if(expanded&&scroll.current)scroll.current.scrollTop=0;
  if(!focusNewCard.current)return;
  focusNewCard.current=false;
  if(!expanded)card.current?.scrollIntoView({block:'start',behavior:'instant'});
  heading.current?.focus({preventScroll:true});
 },[position,question.id,expanded]);

 useLayoutEffect(()=>{
  if(!focusRevealedCard.current)return;
  focusRevealedCard.current=false;
  if(expanded&&scroll.current)scroll.current.scrollTop=0;
  heading.current?.focus({preventScroll:true});
 },[flipped,expanded]);

 function open(){
  setInlineHeight(card.current?.getBoundingClientRect().height??0);
  returnFocus.current=true;
  setExpanded(true);
 }

 function selectCard(next:number,focusCard=false){
  if(!Number.isInteger(next)||next<0||next>=total||next===position)return;
  focusNewCard.current=focusCard;
  onSelect(next);
 }

 function move(direction:number){
  selectCard((position+direction+total)%total,true);
 }

 function flip(){
  focusRevealedCard.current=true;
  onFlip();
 }

 function shortcut(event:KeyboardEvent<HTMLElement>){
  const target=event.target;
  if(event.defaultPrevented||event.nativeEvent.isComposing||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
  if(target instanceof Element&&target.closest('input,select,textarea,summary,a,[contenteditable]'))return;
  const arrowFlip=event.key==='ArrowUp'||event.key==='ArrowDown';
  const spaceFlip=event.key===' '&&!(target instanceof Element&&target.closest('button'));
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault();
   if(!event.repeat)move(event.key==='ArrowLeft'?-1:1);
  }else if(arrowFlip||spaceFlip){
   event.preventDefault();
   if(!event.repeat)flip();
  }
 }

 const flashcard=<article className="flashcard atlas-flashcard" ref={card} aria-labelledby={cardTitle} onKeyDown={expanded?undefined:shortcut}>
  <div className="question-meta flashcard-meta">
   <span className="flash-topic">{question.topic}</span>
   <label className="flashcard-jump">
    <span className="sr-only">Go to flashcard</span>
    <select aria-label="Go to flashcard" value={position} onChange={event=>selectCard(Number(event.target.value))}>
     {Array.from({length:total},(_,index)=><option key={index} value={index}>{index+1} / {total}</option>)}
    </select>
   </label>
   <div className="flashcard-tools">
    {onSave&&<button type="button" className="btn secondary library-save" disabled={busy} aria-pressed={!!saved} aria-label={saved?'Remove from saved cards':'Save for later'} onClick={onSave}>
     <Bookmark size={16}/><span>{saved?'Saved':'Save'}</span>
    </button>}
    {!expanded&&<button ref={launch} type="button" className="btn flash-expand" aria-haspopup="dialog" onClick={open}>
     <Maximize size={16}/>Full screen
    </button>}
   </div>
   <div className="flashcard-track" role="progressbar" aria-label="Position in this deck" aria-valuemin={0} aria-valuemax={total} aria-valuenow={position+1}>
    <i style={{width:`${100*(position+1)/total}%`}}/>
   </div>
  </div>
  <div className="flash-scroll" ref={scroll} id={faceId} role={expanded?'region':undefined} aria-label={expanded?'Flashcard content':undefined} tabIndex={expanded?0:undefined}>
   <div className={'flash-content '+(flipped?'flipped':'')} key={question.id}>
    <div className="flash-face-label">{flipped?'Answer':'Question'}</div>
    <h2 ref={heading} id={cardTitle} tabIndex={-1}>{flipped?question.choices[question.answer]:question.studyPrompt||question.prompt}</h2>
    {!flipped&&<Visual q={question}/>}
    {flipped&&<>
     <p>{question.explanation}</p>
     <div className="flash-recall-actions">
     {onKnown&&<button type="button" className="btn secondary" aria-pressed={!!known} onClick={()=>{if(unlearnedOnly&&!known)focusNewCard.current=true;onKnown();}}><Check size={16}/>{known?'Marked known':'Mark known'}</button>}
     {onReview&&<button type="button" className="btn flash-review-mark" aria-label="Review this card again" aria-pressed={!!marked}
      onClick={()=>{if(reviewOnly&&marked)focusNewCard.current=true;onReview();}}>
      {marked?<Check size={16}/>:<Flag size={16}/>}
      {marked?'Marked for review':'Review again'}
     </button>}
     </div>
     <ConceptCoach lesson={question.learning}/>
     <a className="source-link" href={question.sourceUrl} target="_blank" rel="noopener noreferrer">{question.sourceLabel}<ArrowUpRight size={14}/></a>
    </>}
   </div>
  </div>
  <div className="flash-actions">
   <button type="button" className="btn quiet" aria-label="Previous flashcard" aria-keyshortcuts="ArrowLeft" disabled={total<2} onClick={()=>move(-1)}><ArrowLeft size={17}/><span>Previous</span></button>
   <button type="button" className="btn primary" aria-controls={faceId} aria-keyshortcuts="ArrowUp ArrowDown Space" onClick={flip}><RotateCcw size={17}/>{flipped?'Show question':'Show answer'}</button>
   <button type="button" className="btn quiet" aria-label="Next flashcard" aria-keyshortcuts="ArrowRight" disabled={total<2} onClick={()=>move(1)}><span>Next</span><ArrowRight size={17}/></button>
  </div>
 </article>;

 if(!expanded)return flashcard;
 return <>
  <div className="flashcard-placeholder" style={{height:inlineHeight}} aria-hidden="true"/>
  <dialog ref={dialog} className="flash-stage" aria-labelledby={stageTitle} onKeyDown={shortcut}
   onCancel={event=>{event.preventDefault();setExpanded(false);}}>
   <header className="flash-stage-header">
    <div className="flash-stage-brand">
     <span className="tiny-icon violet" aria-hidden="true"><BookOpen size={20}/></span>
     <div><h2 id={stageTitle}>Flashcards</h2><p>{unitLabel}</p></div>
    </div>
    <button type="button" className="btn secondary flash-exit" onClick={()=>setExpanded(false)}><Minimize size={17}/><span>Exit full screen</span></button>
   </header>
   <div className="flash-stage-main">
    {error&&<p className="flash-stage-error" role="alert">{error}</p>}
    {flashcard}
   </div>
   <footer className="flash-stage-footer" aria-hidden="true">
    <span><kbd>←</kbd> <kbd>→</kbd> Navigate</span><span><kbd>↑</kbd> <kbd>↓</kbd> or <kbd>Space</kbd> Flip</span><span><kbd>Esc</kbd> Exit</span>
   </footer>
  </dialog>
 </>;
}
