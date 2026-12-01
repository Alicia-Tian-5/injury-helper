// Follow-up visit: the next appointment with the doctor (date, time, place
// and questions to ask), kept on this device like the doctor visit answers,
// plus the home page reminders for it and for a record not written today,
// and a calendar file with two reminders. Uses DATE_PATTERN, addDays, icsText
// and icsDate from rehab-plan.js.

var FOLLOW_UP_KEY = 'injury-helper-follow-up';
var FOLLOW_UP_PLACE_MAX = 80;
var FOLLOW_UP_QUESTIONS_MAX = 500;
// The home page shows a visit this many days ahead.
var FOLLOW_UP_SOON_DAYS = 7;
// Someone who wrote a record in this many days is still recovering, so the
// home page reminds them when today has none.
var PAIN_REMINDER_DAYS = 14;
var TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

// Trimmed values from the form. An empty time means "some time that day".
function followUpFromForm(input, now) {
  return {
    date: String(input.date || ''),
    time: String(input.time || ''),
    place: String(input.place || '').trim(),
    questions: String(input.questions || '').trim(),
    createdAt: now.getTime()
  };
}

// Problems as {field, problem}, like planItemProblems. A visit must be
// today or later.
function followUpProblems(visit, today) {
  var problems = [];
  if (!DATE_PATTERN.test(visit.date)) problems.push({field: 'date', problem: 'missing'});
  else if (visit.date < today) problems.push({field: 'date', problem: 'past'});
  if (visit.time !== '' && !TIME_PATTERN.test(visit.time)) problems.push({field: 'time', problem: 'bad'});
  if (visit.place.length > FOLLOW_UP_PLACE_MAX) problems.push({field: 'place', problem: 'tooLong'});
  if (visit.questions.length > FOLLOW_UP_QUESTIONS_MAX) problems.push({field: 'questions', problem: 'tooLong'});
  return problems;
}

// Whether a saved or backed-up value is a follow-up visit. A past date is
// fine here: it was in the future when it was saved.
function isFollowUp(visit) {
  return visit !== null && typeof visit === 'object' && typeof visit.date === 'string' &&
    typeof visit.time === 'string' && typeof visit.place === 'string' && typeof visit.questions === 'string' &&
    typeof visit.createdAt === 'number' && followUpProblems(visit, '0000-01-01').length === 0;
}

// One question per non-empty line.
function followUpQuestionList(visit) {
  return visit.questions.split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
}

// Whole days from `from` to `to` (both YYYY-MM-DD); negative when `to` is earlier.
function daysBetween(from, to) {
  return Math.round((new Date(to + 'T12:00:00') - new Date(from + 'T12:00:00')) / 86400000);
}

// Days until the visit: 0 on the day, negative once it has passed.
function followUpDaysLeft(visit, today) {
  return daysBetween(today, visit.date);
}

// Whether the home page shows the visit: from a week before until the day.
function followUpIsSoon(visit, today) {
  if (!visit) return false;
  var days = followUpDaysLeft(visit, today);
  return days >= 0 && days <= FOLLOW_UP_SOON_DAYS;
}

// Whether to remind about today's record: some record in the last two
// weeks, none today. Two quiet weeks probably mean the injury has healed.
function needsRecordToday(entries, today) {
  var since = addDays(today, -(PAIN_REMINDER_DAYS - 1));
  var recent = entries.some(function (entry) { return entry.date >= since && entry.date < today; });
  return recent && !entries.some(function (entry) { return entry.date === today; });
}

function loadFollowUp() {
  try {
    var saved = JSON.parse(localStorage.getItem(FOLLOW_UP_KEY));
    return isFollowUp(saved) ? saved : null;
  } catch (e) {
    return null;
  }
}

// Saves the visit, or removes it when `visit` is null. Returns false when
// the browser blocks storage.
function saveFollowUp(visit) {
  try {
    if (visit) localStorage.setItem(FOLLOW_UP_KEY, JSON.stringify(visit));
    else localStorage.removeItem(FOLLOW_UP_KEY);
    return true;
  } catch (e) {
    return false;
  }
}

// ---- Calendar file ----

// An iCalendar duration in minutes, such as "-PT240M".
function icsMinutes(minutes) {
  return (minutes < 0 ? '-' : '') + 'PT' + Math.abs(minutes) + 'M';
}

// A calendar file with the visit and two reminders: 8 pm the evening before,
// and 8 am that day (or an hour before, when the visit is at 9 or earlier).
// Without a time it is an all-day event. `title` is in the page's language.
function followUpCalendar(visit, title, now) {
  var stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  var start = visit.time ? Number(visit.time.slice(0, 2)) * 60 + Number(visit.time.slice(3)) : 0;
  var morning = !visit.time ? 8 * 60 : start > 9 * 60 ? 8 * 60 - start : -60;
  var summary = title + (visit.place ? ': ' + visit.place : '');
  var details = followUpQuestionList(visit).map(function (question) { return '- ' + question; }).join('\n');
  var when = visit.time
    ? ['DTSTART:' + icsDate(visit.date) + 'T' + visit.time.replace(':', '') + '00', 'DURATION:PT1H']
    : ['DTSTART;VALUE=DATE:' + icsDate(visit.date), 'DTEND;VALUE=DATE:' + icsDate(addDays(visit.date, 1))];
  var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sports Injury Helper//Follow-up visit//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT', 'UID:follow-up-' + visit.createdAt + '@injury-helper', 'DTSTAMP:' + stamp]
    .concat(when, ['SUMMARY:' + icsText(summary)], details ? ['DESCRIPTION:' + icsText(details)] : []);
  [-(start + 4 * 60), morning].forEach(function (minutes) {
    lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText(summary), 'TRIGGER:' + icsMinutes(minutes), 'END:VALARM');
  });
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n') + '\r\n';
}
