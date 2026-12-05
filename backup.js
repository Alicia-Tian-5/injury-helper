// Backup and restore: the recovery log (with photos), the rehab plan and its
// ticks, the training log, the days a warm-up was finished, the next doctor
// visit and the steps back to sport after a concussion, in one file, so they
// survive a new phone or cleared site data. A restore merges: nothing already
// here is deleted, and nothing is added twice. Needs recovery-log.js,
// rehab-plan.js, training-load.js, follow-up.js and concussion-steps.js.
// Backups made before the training log, warm-up days, doctor visit and
// concussion steps were added still restore.

var BACKUP_FORMAT = 'injury-helper-backup';
var BACKUP_VERSION = 1;

function makeBackup(entries, items, marks, now, training, warmupDays, followUp, concussion) {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: now.getTime(),
    entries: entries.map(function (entry) {
      // Records saved before a field existed have no value for it.
      return {
        date: entry.date, text: entry.text,
        painRest: entry.painRest == null ? null : entry.painRest,
        painExercise: entry.painExercise == null ? null : entry.painExercise,
        mood: entry.mood == null ? null : entry.mood,
        photo: entry.photo || null, createdAt: entry.createdAt
      };
    }),
    items: items.map(function (item) { return Object.assign({}, item); }),
    done: marks.map(function (mark) { return {itemId: mark.itemId, date: mark.date}; }),
    training: (training || []).map(function (session) {
      return {id: session.id, date: session.date, minutes: session.minutes, effort: session.effort, createdAt: session.createdAt};
    }),
    warmupDays: (warmupDays || []).slice(),
    followUp: followUp ? Object.assign({}, followUp) : null,
    concussion: concussionStarted(concussion) ? JSON.parse(JSON.stringify(concussion)) : null
  };
}

// Whether someone has begun the steps after a concussion: a step recorded,
// or the doctor's clearance ticked.
function concussionStarted(state) {
  return Boolean(state) && (state.history.length > 0 || state.cleared);
}

function backupFileName(today) {
  return 'injury-helper-backup-' + today + '.json';
}

function isTime(value) {
  return typeof value === 'number' && isFinite(value) && value >= 0;
}

function isBackupEntry(entry) {
  return entry !== null && typeof entry === 'object' &&
    typeof entry.date === 'string' && typeof entry.text === 'string' && isTime(entry.createdAt) &&
    (entry.photo === null || (typeof entry.photo === 'string' && entry.photo.indexOf('data:image/') === 0)) &&
    logEntryProblems(entry).length === 0;
}

function isBackupSession(session) {
  return session !== null && typeof session === 'object' && typeof session.id === 'string' && isTime(session.createdAt) &&
    trainingEntryProblems(String(session.date), String(session.minutes), String(session.effort), '9999-12-31').length === 0;
}

function isBackupItem(item) {
  return item !== null && typeof item === 'object' && item.id !== undefined &&
    typeof item.name === 'string' && typeof item.amount === 'string' && Array.isArray(item.days) &&
    item.days.every(function (day) { return ALL_WEEKDAYS.indexOf(day) >= 0; }) &&
    typeof item.start === 'string' && typeof item.end === 'string' && isTime(item.createdAt) &&
    planItemProblems(item).length === 0;
}

// The backup in a file's text, or null if it is not one of this site's
// backups or anything in it is damaged; then nothing is restored at all.
function readBackup(text) {
  var backup;
  try { backup = JSON.parse(text); } catch (error) { return null; }
  if (backup === null || typeof backup !== 'object' || backup.format !== BACKUP_FORMAT ||
      backup.version !== BACKUP_VERSION || !isTime(backup.createdAt) ||
      !Array.isArray(backup.entries) || !Array.isArray(backup.items) || !Array.isArray(backup.done)) return null;
  if (!backup.entries.every(isBackupEntry) || !backup.items.every(isBackupItem)) return null;
  // Older backups have no training log, warm-up days, doctor visit or concussion steps.
  backup.training = backup.training === undefined ? [] : backup.training;
  backup.warmupDays = backup.warmupDays === undefined ? [] : backup.warmupDays;
  backup.followUp = backup.followUp === undefined ? null : backup.followUp;
  backup.concussion = backup.concussion === undefined ? null : backup.concussion;
  if (backup.followUp !== null && !isFollowUp(backup.followUp)) return null;
  if (backup.concussion !== null && !isConcussionState(backup.concussion)) return null;
  if (!Array.isArray(backup.training) || !backup.training.every(isBackupSession)) return null;
  if (!Array.isArray(backup.warmupDays) || !backup.warmupDays.every(function (date) { return DATE_PATTERN.test(date); })) return null;
  var itemIds = backup.items.map(function (item) { return item.id; });
  var marksFit = backup.done.every(function (mark) {
    return mark !== null && typeof mark === 'object' && itemIds.indexOf(mark.itemId) >= 0 &&
      typeof mark.date === 'string' && DATE_PATTERN.test(mark.date);
  });
  return marksFit ? backup : null;
}

// What makes two copies the same record or exercise, wherever they were saved.
function entryIdentity(entry) {
  return [entry.date, entry.createdAt, entry.text].join('|');
}

function itemIdentity(item) {
  return [item.createdAt, item.name, item.start].join('|');
}

// What a restore adds to what is already here: the records and exercises not
// here yet, and where each backed-up exercise's ticks belong. `existingId`
// is an exercise already here; a new one gets its id when it is saved.
function mergeBackup(backup, current) {
  var entryKeys = current.entries.map(entryIdentity);
  var entries = backup.entries.filter(function (entry) { return entryKeys.indexOf(entryIdentity(entry)) < 0; });
  var items = backup.items.map(function (item) {
    var same = current.items.filter(function (existing) { return itemIdentity(existing) === itemIdentity(item); })[0];
    return {item: item, existingId: same ? same.id : null};
  });
  var sessionIds = (current.training || []).map(function (session) { return session.id; });
  var training = (backup.training || []).filter(function (session) { return sessionIds.indexOf(session.id) < 0; });
  var warmupDays = (backup.warmupDays || []).filter(function (date) { return (current.warmupDays || []).indexOf(date) < 0; });
  return {
    entries: entries,
    items: items,
    done: backup.done,
    training: training,
    warmupDays: warmupDays,
    // A visit already here is newer than any in a backup, so it stays.
    followUp: current.followUp ? null : backup.followUp || null,
    // Likewise steps already begun here are newer than a backup's.
    concussion: concussionStarted(current.concussion) ? null : backup.concussion || null,
    skipped: backup.entries.length - entries.length + items.filter(function (pair) { return pair.existingId !== null; }).length
  };
}
