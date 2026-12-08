import {env} from 'cloudflare:workers';

// One owner-requested build clean-up. Keep this ID fixed on later releases.
export const DASHBOARD_RESET_ID='atlas-dashboard-29';
export type ProgressEpoch={id:string;at:number};
let pending:Promise<ProgressEpoch>|null=null;
export function progressEpoch():Promise<ProgressEpoch>{
 if(!pending)pending=initialize().catch(error=>{pending=null;throw error;});
 return pending;
}
async function initialize():Promise<ProgressEpoch>{
 const db=env.DB;if(!db)throw Error('Study storage is unavailable.');
 let record=await db.prepare('SELECT id,cutoff FROM progress_resets WHERE id=?').bind(DASHBOARD_RESET_ID).first<{id:string;cutoff:number}>();
 if(!record){
  const at=Date.now();
  // The deletions and completion marker commit together. A completed cleanup
  // never repeats, including when several initial requests arrive together.
  await db.batch([
   db.prepare('DELETE FROM attempts WHERE NOT EXISTS(SELECT 1 FROM progress_resets WHERE id=?)').bind(DASHBOARD_RESET_ID),
   db.prepare('DELETE FROM bookmarks WHERE NOT EXISTS(SELECT 1 FROM progress_resets WHERE id=?)').bind(DASHBOARD_RESET_ID),
   db.prepare('DELETE FROM quiz_sessions WHERE NOT EXISTS(SELECT 1 FROM progress_resets WHERE id=?)').bind(DASHBOARD_RESET_ID),
   db.prepare('DELETE FROM ai_study_requests WHERE NOT EXISTS(SELECT 1 FROM progress_resets WHERE id=?)').bind(DASHBOARD_RESET_ID),
   db.prepare('DELETE FROM progress_archives WHERE NOT EXISTS(SELECT 1 FROM progress_resets WHERE id=?)').bind(DASHBOARD_RESET_ID),
   // Retain older markers so a draining worker or rollback cannot replay an old clear.
   db.prepare('INSERT OR IGNORE INTO progress_resets(id,cutoff,created_at,session_count,attempt_count) VALUES(?,?,?,0,0)').bind(DASHBOARD_RESET_ID,at,at),
  ]);
  record=await db.prepare('SELECT id,cutoff FROM progress_resets WHERE id=?').bind(DASHBOARD_RESET_ID).first<{id:string;cutoff:number}>();
 }
 if(!record)throw Error('Study storage is unavailable.');
 return {id:record.id,at:record.cutoff};
}
