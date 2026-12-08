// Reuse the questions already loaded in this session. The server still supplies
// their order and every mutable field, including which feedback may be revealed.
const stateFields = ['selected','hintRevealed','aiAssisted','coachUsed','nudge','correct','explanation'] as const;
export function mergeSessionUpdate(previous:any, update:any) {
  if (!update?.compact) return update;
  if (!previous || previous.id !== update.id || previous.mode !== update.mode ||
      previous.moduleId !== update.moduleId || previous.total !== update.total ||
      !Array.isArray(update.items) || update.items.length !== previous.items?.length) {
    throw new Error('A full session refresh is required.');
  }
  const byId = new Map<string,any>(previous.items.map((q:any) => [q.id,q]));
  const seen = new Set<string>();
  const items = update.items.map((state:any) => {
    const existing = byId.get(state.id);
    if (!existing || seen.has(state.id)) throw new Error('A full session refresh is required.');
    seen.add(state.id);
    if (stateFields.every(key => existing[key] === state[key])) return existing;
    const {selected,hintRevealed,aiAssisted,coachUsed,nudge,correct,explanation,...question} = existing;
    return {...question,...state};
  });
  const {compact,...metadata} = update;
  return {...metadata,items};
}
