// Tell family and friends: what goes into a message for the people around
// the injured person, worked out from what they saved (the rehab plan, the
// latest pain scores). The page writes the message and the person copies or
// shares it; nothing is sent or uploaded. Uses rehabStageOf and addDays from
// rehab-plan.js and sortLogEntries from recovery-log.js.

// Things family and friends can help with, in the order they are shown.
var FAMILY_HELP = ['visit', 'errands', 'exercise', 'talk', 'ride', 'noSport'];

// The injury in the rehab plan, from the stage added most recently from an
// assessment, as {injury, injuryDate}; null when the plan has none.
function familyPlanInjury(items) {
  var newest = items.filter(function (item) { return rehabStageOf(item) && rehabStageOf(item).days; })
    .sort(function (a, b) { return b.createdAt - a.createdAt; })[0];
  if (!newest) return null;
  var injury = findInjury(newest.ref.injury);
  return {injury: injury, injuryDate: addDays(newest.start, -rehabStageOf(newest).days[0])};
}

// The rehab stage (counted from 0) on that day after the injury: the timed
// stage that covers it, or the stage after the last one that is over.
function familyStageIndex(injury, day) {
  var current = 0;
  injury.rehab.forEach(function (stage, index) {
    if (stage.days && day >= stage.days[0]) current = day < stage.days[1] ? index : Math.min(index + 1, injury.rehab.length - 1);
  });
  return current;
}

// The newest record with a pain score, or null.
function latestPainEntry(entries) {
  return sortLogEntries(entries).filter(function (entry) {
    return entry.painRest != null || entry.painExercise != null;
  })[0] || null;
}
