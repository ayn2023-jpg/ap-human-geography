// Shared presentation and server policy. Keep course content out of this module.
export const LEADERBOARD_QUESTION_COUNT = 50;
export const FULL_CHALLENGE_QUESTION_COUNT = 100;
export const LEADERBOARD_TIME_MINUTES = 60;
export const LEADERBOARD_TIME_MS = LEADERBOARD_TIME_MINUTES * 60_000;
export type BoardCount = typeof LEADERBOARD_QUESTION_COUNT | typeof FULL_CHALLENGE_QUESTION_COUNT;
export type EligibilityInput = {total:number;answered:number;mode:string;guest:boolean;timedOut:boolean;registeredCourse:boolean;timeLimitMs:number|null;elapsedMs:number;fullChallenge?:boolean};

export function rankingCount(total:number){
 return total===LEADERBOARD_QUESTION_COUNT||total===FULL_CHALLENGE_QUESTION_COUNT?total:null;
}
export function leaderboardStatus(input:EligibilityInput){
 if(input.guest||!input.registeredCourse)return 'guest';
 const total=rankingCount(input.total);
 if(!total||total===FULL_CHALLENGE_QUESTION_COUNT&&!input.fullChallenge)return 'count';
 if(!['learn','exam'].includes(input.mode))return 'mode';
 if(input.timedOut)return 'expired';
 if(total===LEADERBOARD_QUESTION_COUNT){
  if(input.timeLimitMs!==LEADERBOARD_TIME_MS)return 'timer';
  if(input.elapsedMs>=LEADERBOARD_TIME_MS)return 'expired';
 }else if(input.timeLimitMs!==null)return 'timer';
 if(input.answered!==total)return 'incomplete';
 return 'eligible';
}

// Old 50-question standings retain their existing eligibility rules. Earlier
// 100-question practice sessions stay private unless created as a Full Challenge.
export const QUALIFYING_ATTEMPT_SQL = `a.mode IN ('learn','exam')
 AND s.guest_id IS NULL AND s.user_id = a.user_id
 AND s.completed_at IS NOT NULL
 AND (
   (a.total = ${LEADERBOARD_QUESTION_COUNT}
    AND s.deadline - s.started_at = ${LEADERBOARD_TIME_MS}
    AND s.completed_at < s.deadline AND a.elapsed_ms < ${LEADERBOARD_TIME_MS})
   OR (a.total = ${FULL_CHALLENGE_QUESTION_COUNT}
    AND s.deadline IS NULL AND json_extract(s.payload,'$.fullChallenge') = 1)
 )
 AND json_array_length(s.payload,'$.items') = a.total
 AND (SELECT COUNT(*) FROM json_each(s.payload,'$.answers')) = a.total
 AND COALESCE(json_extract(s.payload,'$.timedOut'),0) = 0`;
