'use client';

import {useMemo,useState} from 'react';
import {BookOpen,Calculator,Layers,Printer,Search} from 'lucide-react';
import StudyDeck from './study-deck';
import type {Question} from '../../lib/courses';

type Term={id:string;name:string;definition:string;example?:string;contrast?:string;sourceUrl?:string};
const tools=[{id:'cards',label:'Flashcards',Icon:Layers},{id:'terms',label:'Glossary',Icon:BookOpen},{id:'calculator',label:'Calculator',Icon:Calculator}] as const;
const sample=['100000','1800','900','1200','700'];
const fields=['Population','Births in the year','Deaths in the year','People moving in','People moving out'];
const number=new Intl.NumberFormat('en-US',{maximumFractionDigits:3});

function PopulationCalculator(){
 const [values,setValues]=useState(sample);
 const entries=values.map(value=>value.trim()===''?NaN:Number(value));
 const [population,births,deaths,arrivals,departures]=entries;
 const valid=entries.every(value=>Number.isSafeInteger(value)&&value>=0)&&population>0;
 const natural=births-deaths,net=arrivals-departures;
 const results=[
  ['Crude birth rate',births/population*1000,'per 1,000','Births ÷ population × 1,000'],
  ['Crude death rate',deaths/population*1000,'per 1,000','Deaths ÷ population × 1,000'],
  ['Natural increase rate',natural/population*100,'%','(Births − deaths) ÷ population × 100'],
  ['Net migration',net,'people','Arrivals − departures'],
  ['Total population change',natural+net,'people','Births − deaths + net migration'],
 ] as const;
 return <section className="tools-panel">
  <div className="tools-panel-heading"><div><h2>Population calculator</h2><p>Enter counts for one year. Use the midyear population for the rates.</p></div><button type="button" className="btn secondary" onClick={()=>setValues(sample)}>Load example</button></div>
  <div className="tools-inputs">{fields.map((label,index)=><label key={label}>{label}<input type="number" min={index===0?1:0} step="1" value={values[index]} onChange={event=>setValues(current=>current.map((value,i)=>i===index?event.target.value:value))}/></label>)}</div>
  {valid?<dl className="tools-results" aria-live="polite">{results.map(([label,value,unit,formula])=><div key={label}><dt>{label}</dt><dd><strong>{number.format(value)}</strong> <span>{unit}</span></dd><dd className="tools-formula">{formula}</dd></div>)}</dl>
   :<p className="tools-note" role="status">Enter whole numbers and a population greater than zero to see the results.</p>}
 </section>;
}

export default function PracticeTools({title,unit,studyKey,questions,terms,savedIds}:{title:string;unit:string;studyKey:string;questions:Question[];terms:Term[];savedIds?:string[]}){
 const [active,setActive]=useState<(typeof tools)[number]['id']>('cards');
 const [query,setQuery]=useState('');
 const matches=useMemo(()=>{
  const needle=query.trim().toLowerCase();
  return terms.filter(term=>[term.name,term.definition,term.example,term.contrast].some(value=>value?.toLowerCase().includes(needle)));
 },[query,terms]);

 return <>
  <div className="tools-picker" role="group" aria-label="Study tools">
   {tools.map(({id,label,Icon})=><button key={id} className={'btn '+(active===id?'primary':'quiet')} type="button" onClick={()=>setActive(id)} aria-pressed={active===id}><Icon size={17} aria-hidden="true"/>{label}</button>)}
  </div>
  <div hidden={active!=='cards'}>
   <StudyDeck title={title} unit={unit} studyKey={studyKey} questions={questions} savedIds={savedIds}/>
  </div>
  {active==='terms'&&<section className="tools-panel tools-glossary">
   <div className="tools-panel-heading"><div><h2>{title} glossary</h2><p aria-live="polite">{matches.length} {matches.length===1?'term':'terms'}</p></div><button type="button" className="btn secondary" onClick={()=>window.print()} disabled={!matches.length}><Printer size={16}/>Print glossary</button></div>
   <label className="search tools-search"><Search size={16}/><input type="search" aria-label="Search vocabulary" placeholder="Search vocabulary" value={query} onChange={event=>setQuery(event.target.value)}/></label>
   {matches.length?<dl className="tools-terms">{matches.map(term=><div key={term.id}><dt>{term.name}</dt><dd>{term.definition}</dd>{term.example&&<dd className="tools-example">{term.example}</dd>}{term.contrast&&<dd>{term.contrast}</dd>}{term.sourceUrl&&<dd><a className="source-link" href={term.sourceUrl} target="_blank" rel="noopener noreferrer">Class source</a></dd>}</div>)}</dl>:<p className="tools-note">No terms match your search.</p>}
  </section>}
  {active==='calculator'&&<PopulationCalculator/>}
 </>;
}
