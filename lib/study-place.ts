type StudyPlace = {
 questionId:string;
 topic:string;
 order:string[];
};

export function readStudyPlace(key:string,unit:string):unknown{
 try{return JSON.parse(localStorage.getItem(key+':'+unit)||'null');}
 catch{return null;}
}

export function readLastStudyUnit(key:string,units:string[]):string|null{
 try{
  const unit=localStorage.getItem(key+':last');
  return unit&&units.includes(unit)?unit:null;
 }catch{return null;}
}

export function saveStudyPlace(key:string,unit:string,place:StudyPlace){
 try{
  localStorage.setItem(key+':'+unit,JSON.stringify(place));
  localStorage.setItem(key+':last',unit);
  return true;
 }catch{return false;}
}

export function restoreStudyPlace<T extends {id:string;topic:string}>(questions:T[],saved:unknown){
 const place=saved&&typeof saved==='object'?saved as Partial<StudyPlace>:{};
 const storedOrder=Array.isArray(place.order)?place.order.filter(id=>typeof id==='string'):[];
 const byId=new Map(questions.map(question=>[question.id,question]));
 const ids=[...new Set([...storedOrder,...byId.keys()])];
 const ordered=ids.filter(id=>byId.has(id)).map(id=>byId.get(id)!);
 const topic=ordered.some(question=>question.topic===place.topic)?place.topic!:'all';
 const visible=ordered.filter(question=>topic==='all'||question.topic===topic);
 const position=Math.max(0,visible.findIndex(question=>question.id===place.questionId));
 return {questions:ordered,topic,position};
}

export function readStudyReview(key:string,unit:string):string[]|null{
 try{
  const ids:unknown=JSON.parse(localStorage.getItem(key+':review:'+unit)||'[]');
  return Array.isArray(ids)?ids.filter(id=>typeof id==='string'):[];
 }catch{return null;}
}

export function writeStudyReview(key:string,unit:string,ids:string[]){
 try{localStorage.setItem(key+':review:'+unit,JSON.stringify(ids));}
 catch{/* Review remains usable for this visit when storage is unavailable. */}
}
