import {env} from 'cloudflare:workers';
import {HttpError,one,run} from './quiz-service';
import {decodeProfilePhoto,PhotoValidationError,profilePhotoUrl} from './profile-images';
const bucket=()=>{if(!env.BUCKET)throw new HttpError(503,'Photo storage is temporarily unavailable. Please try again.');return env.BUCKET;};
const publicProfile=(row:any)=>({name:row.name,avatar:row.avatar,photoUrl:profilePhotoUrl(row.photo_key)});
async function discardUnreferenced(key:string|null){
 if(!key)return;try{if(!await one('SELECT user_id FROM profiles WHERE photo_key=? LIMIT 1',key))await bucket().delete(key);}catch{console.warn('Profile photo cleanup deferred.');}
}
export async function saveProfile(userId:string,body:any){
 const name=typeof body.name==='string'?body.name.trim().replace(/\s+/g,' '):'',avatar=Number(body.avatar),action=body.photoAction??'keep';
 if(name.length<2||name.length>24||/[<>\u0000-\u001f]/.test(name)||!Number.isInteger(avatar)||avatar<0||avatar>7)throw new HttpError(400,'Use a 2–24 character name and choose an avatar.');
 if(!['keep','replace','remove'].includes(action)||action!=='replace'&&body.photo!==undefined)throw new HttpError(400,'Choose a photo action and try again.');
 let bytes:Uint8Array|undefined;if(action==='replace'){try{bytes=decodeProfilePhoto(body.photo);}catch(e){if(e instanceof PhotoValidationError)throw new HttpError(400,e.message);throw e;}}
 const prior=await one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',userId),oldKey=prior?.photo_key??null;
 const newKey=action==='replace'?'profile-photos/'+crypto.randomUUID()+'.jpg':action==='remove'?null:oldKey;
 if(bytes){try{await bucket().put(newKey!,bytes,{httpMetadata:{contentType:'image/jpeg'}});}catch{await discardUnreferenced(newKey);throw new HttpError(503,'Could not upload your photo. Your previous photo is unchanged.');}}
 let committed=false;
 try{
  const result=!prior
   ?await run('INSERT INTO profiles(user_id,name,avatar,photo_key,created_at) VALUES(?,?,?,?,?) ON CONFLICT(user_id) DO NOTHING',userId,name,avatar,newKey,Date.now())
   :action==='keep'
    ?await run('UPDATE profiles SET name=?,avatar=? WHERE user_id=?',name,avatar,userId)
    :await run('UPDATE profiles SET name=?,avatar=?,photo_key=? WHERE user_id=? AND photo_key IS ?',name,avatar,newKey,userId,oldKey);
  if(!result.meta.changes)throw new HttpError(409,'Your profile changed in another tab. Try saving again to apply your changes.');
  committed=true;
 }catch(e){
  // A storage exception can occur after a commit. Never delete a possibly active image.
  let readFailed=false;const latest=await one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',userId).catch(()=>{readFailed=true;return null;});
  if(bytes&&latest?.photo_key===newKey){committed=true;}else{if(bytes&&!readFailed)await discardUnreferenced(newKey);throw e;}
 }
 if(committed&&action!=='keep'&&oldKey&&oldKey!==newKey)await discardUnreferenced(oldKey);
 const profile=await one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',userId).catch(()=>null);
 return publicProfile(profile||{name,avatar,photo_key:newKey});
}
export async function getProfilePhoto(id:string|undefined){
 if(!id||!/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(id))throw new HttpError(404,'Photo not found.');
 const key='profile-photos/'+id+'.jpg';if(!await one('SELECT user_id FROM profiles WHERE photo_key=? LIMIT 1',key))throw new HttpError(404,'Photo not found.');
 const object=await bucket().get(key);if(!object)throw new HttpError(404,'Photo not found.');
 return new Response(object.body,{headers:{'Content-Type':'image/jpeg','Content-Length':String(object.size),'Cache-Control':'private, max-age=300','Vary':'Cookie','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox",'Cross-Origin-Resource-Policy':'same-origin'}});
}
