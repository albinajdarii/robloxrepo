// Assume one miss at the very end of each stage, before its checkpoint activates.
export function replayCost(stages) {
  let elapsed = 0;
  return stages.map(({ minutes, checkpoint }) => {
    const cost = elapsed + minutes;
    elapsed = checkpoint ? 0 : cost;
    return cost;
  });
}
