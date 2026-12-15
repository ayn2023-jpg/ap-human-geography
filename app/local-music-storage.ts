const databaseName='atlas-local-audio';
const storeName='playlists';
const playlistKey='study';
let connection:Promise<IDBDatabase>|undefined;

function openMusicDatabase(){
 return connection??=new Promise<IDBDatabase>((resolve,reject)=>{
  const request=indexedDB.open(databaseName,1);
  request.onupgradeneeded=()=>request.result.createObjectStore(storeName);
  request.onsuccess=()=>{
   const db=request.result;
   db.onversionchange=()=>{db.close();connection=undefined;};
   resolve(db);
  };
  request.onblocked=()=>reject(new Error('Audio storage is busy in another tab.'));
  request.onerror=()=>reject(request.error);
 }).catch(error=>{connection=undefined;throw error;});
}
export async function loadMusicFiles():Promise<File[]>{
 const db=await openMusicDatabase();
 return new Promise((resolve,reject)=>{
  const request=db.transaction(storeName,'readonly').objectStore(storeName).get(playlistKey);
  request.onsuccess=()=>resolve(Array.isArray(request.result)?request.result.filter(file=>file instanceof File):[]);
  request.onerror=()=>reject(request.error);
 });
}
export async function saveMusicFiles(files:File[]){
 const db=await openMusicDatabase();
 await new Promise<void>((resolve,reject)=>{
  const transaction=db.transaction(storeName,'readwrite');
  const store=transaction.objectStore(storeName);
  if(files.length)store.put(files,playlistKey);else store.delete(playlistKey);
  transaction.oncomplete=()=>resolve();
  transaction.onerror=()=>reject(transaction.error);
  transaction.onabort=()=>reject(transaction.error);
 });
}
