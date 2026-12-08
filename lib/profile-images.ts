export const PHOTO_SIZE=256;
export const PHOTO_MAX_BYTES=96*1024;
export class PhotoValidationError extends Error {}
const fail=():never=>{throw new PhotoValidationError('Choose a valid JPG, PNG, or WebP photo and try again.');};
export function profilePhotoUrl(key:unknown):string|null{
 const match=typeof key==='string'&&key.match(/^profile-photos\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\.jpg$/);
 return match?'/api/profile-photo/'+match[1]:null;
}
// Keep only a bounded baseline JPEG. APP/COM segments (including EXIF/GPS) are discarded.
export function sanitizeProfileJpeg(data:Uint8Array):Uint8Array{
 if(data.length<20||data.length>PHOTO_MAX_BYTES||data[0]!==255||data[1]!==216)fail();
 const pieces:Uint8Array[]=[data.slice(0,2)],components=new Map<number,number>(),quantization=new Set<number>(),huffman=new Set<string>();let pos=2,frame=false,scan=false,restartInterval=0;
 while(pos<data.length){
  const start=pos;if(data[pos++]!==255)fail();while(data[pos]===255)pos++;
  const marker=data[pos++];if(marker===undefined||marker===0||marker===216||marker===217||marker>=208&&marker<=215)fail();
  if(pos+2>data.length)fail();const length=(data[pos]<<8)|data[pos+1],end=pos+length;if(length<2||end>data.length)fail();
  if(marker>=192&&marker<=207&&![196,200,204].includes(marker)){
   if(marker!==192||frame||length!==17||data[pos+2]!==8||data[pos+3]!==1||data[pos+4]!==0||data[pos+5]!==1||data[pos+6]!==0||data[pos+7]!==3)fail();
   let blocks=0;for(let i=0;i<3;i++){const at=pos+8+i*3,id=data[at],sampling=data[at+1],horizontal=sampling>>4,vertical=sampling&15,table=data[at+2];if(components.has(id)||horizontal<1||horizontal>4||vertical<1||vertical>4||table>3)fail();blocks+=horizontal*vertical;components.set(id,table);}if(blocks>10)fail();frame=true;
  }
  if(marker===218){
   if(!frame||scan||length!==12||data[pos+2]!==3||data[end-3]!==0||data[end-2]!==63||data[end-1]!==0)fail();
   const ids=new Set<number>();for(let j=0;j<3;j++){const id=data[pos+3+j*2],tables=data[pos+4+j*2];if(ids.has(id)||!components.has(id)||!quantization.has(components.get(id)!)||!huffman.has('0:'+String(tables>>4))||!huffman.has('1:'+String(tables&15)))fail();ids.add(id);}scan=true;let i=end,entropy=false,nextRestart=208;
   while(i<data.length){
    if(data[i++]!==255){entropy=true;continue;}
    const code=data[i++];if(code===0){entropy=true;continue;}if(code>=208&&code<=215){if(!restartInterval||code!==nextRestart)fail();nextRestart=208+(nextRestart-207)%8;continue;}
    if(code===217&&i===data.length&&entropy){pieces.push(data.slice(start));pos=data.length;break;}fail();
   }
   if(pos!==data.length)fail();break;
  }
  if(!(marker>=224&&marker<=239||marker===254)){
   if(![192,196,219,221].includes(marker))fail();
   if(marker===219){let i=pos+2;while(i<end){const table=data[i++];if(table>3||i+64>end)fail();for(let j=0;j<64;j++)if(!data[i++])fail();quantization.add(table);}if(i!==end||length<67)fail();}
   if(marker===196){if(length<20)fail();let i=pos+2;while(i<end){const spec=data[i++],kind=spec>>4,table=spec&15;if(kind>1||table>3||i+16>end)fail();let count=0,space=1;for(let j=0;j<16;j++){const codes=data[i++];count+=codes;space=space*2-codes;if(space<0)fail();}if(count<1||count>256||i+count>end)fail();const symbols=new Set<number>();for(let j=0;j<count;j++){const value=data[i++];if(symbols.has(value)||kind===0&&value>11||kind===1&&((value&15)>10||(value&15)===0&&value!==0&&value!==240))fail();symbols.add(value);}huffman.add(kind+':'+table);}if(i!==end)fail();}
   if(marker===221){if(length!==4)fail();restartInterval=(data[pos+2]<<8)|data[pos+3];}pieces.push(data.slice(start,end));
  }
  pos=end;
 }
 if(!frame||!scan)fail();const total=pieces.reduce((n,p)=>n+p.length,0),result=new Uint8Array(total);let offset=0;for(const piece of pieces){result.set(piece,offset);offset+=piece.length;}return result;
}
export function decodeProfilePhoto(value:unknown):Uint8Array{
 const raw=typeof value==='string'?value:fail();if(!raw.startsWith('data:image/jpeg;base64,'))fail();
 const encoded=raw.slice(23);if(encoded.length>Math.ceil(PHOTO_MAX_BYTES/3)*4||encoded.length%4||! /^[A-Za-z0-9+/]+={0,2}$/.test(encoded))fail();
 let decoded:string;try{decoded=atob(encoded);}catch{fail();}
 return sanitizeProfileJpeg(Uint8Array.from(decoded!,c=>c.charCodeAt(0)));
}
