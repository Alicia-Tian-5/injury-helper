// Ice timer: one icing session with a countdown, then a rest of at least an
// hour before the next. The timer keeps the time it ends rather than counting
// seconds, so a reload or a hidden tab does not lose it. Kept on this device.
// Uses logDateString from recovery-log.js.

var ICE_KEY = 'injury-helper-ice';
var ICE_MINUTES = [10, 15, 20];
var ICE_DEFAULT_MINUTES = 15;
var ICE_REST_MINUTES = 60;
var MINUTE = 60000;

// Injuries (ids from triage.js) whose first aid includes ice.
var ICE_INJURIES = ['ankle', 'sprain', 'strain', 'bruise', 'patella'];

// `endsAt` while running, `pausedLeft` (ms) while paused, and the sessions
// finished so far as {date, endedAt}.
function iceEmpty() {
  return {minutes: ICE_DEFAULT_MINUTES, endsAt: null, pausedLeft: null, sessions: []};
}

function iceRunning(state) {
  return state.endsAt !== null || state.pausedLeft !== null;
}

function iceStart(state, minutes, now) {
  return {minutes: minutes, endsAt: now + minutes * MINUTE, pausedLeft: null, sessions: state.sessions};
}

// Milliseconds left, never below 0.
function iceLeft(state, now) {
  if (state.pausedLeft !== null) return state.pausedLeft;
  return state.endsAt === null ? 0 : Math.max(0, state.endsAt - now);
}

function icePause(state, now) {
  if (state.endsAt === null) return state;
  return {minutes: state.minutes, endsAt: null, pausedLeft: iceLeft(state, now), sessions: state.sessions};
}

function iceResume(state, now) {
  if (state.pausedLeft === null) return state;
  return {minutes: state.minutes, endsAt: now + state.pausedLeft, pausedLeft: null, sessions: state.sessions};
}

// Ends the session at `endedAt` (when it ran out, or when stopped early).
function iceFinish(state, endedAt) {
  return {minutes: state.minutes, endsAt: null, pausedLeft: null,
    sessions: state.sessions.concat([{date: logDateString(new Date(endedAt)), endedAt: endedAt}])};
}

// When the next session may start, or null if it may start now.
function iceNextTime(state, now) {
  var last = state.sessions[state.sessions.length - 1];
  if (!last) return null;
  var next = last.endedAt + ICE_REST_MINUTES * MINUTE;
  return next > now ? next : null;
}

function iceCountOn(state, date) {
  return state.sessions.filter(function (session) { return session.date === date; }).length;
}

function loadIce() {
  var state = iceEmpty();
  try {
    var saved = JSON.parse(localStorage.getItem(ICE_KEY));
    if (saved && typeof saved === 'object') {
      if (ICE_MINUTES.indexOf(saved.minutes) >= 0) state.minutes = saved.minutes;
      if (typeof saved.endsAt === 'number') state.endsAt = saved.endsAt;
      else if (typeof saved.pausedLeft === 'number') state.pausedLeft = saved.pausedLeft;
      if (Array.isArray(saved.sessions)) {
        // Only recent sessions matter: today's count and the rest before the next.
        state.sessions = saved.sessions.filter(function (session) {
          return session && typeof session.endedAt === 'number' && typeof session.date === 'string';
        }).slice(-50);
      }
    }
  } catch (e) { /* storage blocked or broken: start fresh */ }
  return state;
}

function saveIce(state) {
  try { localStorage.setItem(ICE_KEY, JSON.stringify(state)); } catch (e) { /* storage blocked: lost on reload */ }
}
