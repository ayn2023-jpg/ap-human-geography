// Shared presentation and server policy. Keep course content out of this module.
export const LEADERBOARD_QUESTION_COUNT = 50;
export const LEADERBOARD_TIME_MINUTES = 60;
export const LEADERBOARD_TIME_MS = LEADERBOARD_TIME_MINUTES * 60_000;
export type EligibilityInput = {total:number;answered:number;mode:string;guest:boolean;timedOut:boolean;registeredCourse:boolean;timeLimitMs:number|null;elapsedMs:number};
export function leaderboardStatus(input:EligibilityInput){
 if(input.guest||!input.registeredCourse)return 'guest';
 if(input.total!==LEADERBOARD_QUESTION_COUNT)return 'count';
 if(!['learn','exam'].includes(input.mode))return 'mode';
 if(input.timedOut||input.elapsedMs>=LEADERBOARD_TIME_MS&&input.timeLimitMs===LEADERBOARD_TIME_MS)return 'expired';
 if(input.timeLimitMs!==LEADERBOARD_TIME_MS)return 'timer';
 if(input.answered!==LEADERBOARD_QUESTION_COUNT)return 'incomplete';
 return 'eligible';
}
// Reevaluate historical results against the same rule, without deleting scores
// or rewriting old attempts. Study hints are explicitly allowed.
export const QUALIFYING_ATTEMPT_SQL = `a.total = ${LEADERBOARD_QUESTION_COUNT}
 AND a.mode IN ('learn','exam')
 AND s.guest_id IS NULL AND s.user_id = a.user_id
 AND s.completed_at IS NOT NULL
 AND s.deadline - s.started_at = ${LEADERBOARD_TIME_MS}
 AND s.completed_at < s.deadline
 AND a.elapsed_ms < ${LEADERBOARD_TIME_MS}
 AND json_array_length(s.payload,'$.items') = ${LEADERBOARD_QUESTION_COUNT}
 AND (SELECT COUNT(*) FROM json_each(s.payload,'$.answers')) = ${LEADERBOARD_QUESTION_COUNT}
 AND COALESCE(json_extract(s.payload,'$.timedOut'),0) = 0`;
