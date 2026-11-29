// Display settings: light, dark or following the system, and the text size.
// Loaded in the page's head, so the colours and size are set before the page
// is drawn and it never flashes the wrong way. Kept on this device.

var THEME_KEY = 'injury-helper-theme';
var TEXT_SIZE_KEY = 'injury-helper-text-size';
var THEMES = ['system', 'light', 'dark'];
var TEXT_SIZES = ['standard', 'large', 'larger'];

function readDisplaySetting(key, allowed) {
  try {
    var value = localStorage.getItem(key);
    return allowed.indexOf(value) >= 0 ? value : allowed[0];
  } catch (e) {
    return allowed[0];
  }
}

function saveDisplaySetting(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: back to the default next time */ }
}

// "system" follows the phone or computer; the others are fixed.
function resolvedTheme(theme, systemDark) {
  return theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
}

var systemDarkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function applyDisplay() {
  var root = document.documentElement;
  root.dataset.theme = resolvedTheme(readDisplaySetting(THEME_KEY, THEMES), !!(systemDarkQuery && systemDarkQuery.matches));
  root.dataset.textSize = readDisplaySetting(TEXT_SIZE_KEY, TEXT_SIZES);
}

applyDisplay();
// Following the system means changing when the system changes.
if (systemDarkQuery && systemDarkQuery.addEventListener) systemDarkQuery.addEventListener('change', applyDisplay);
