// ===== Theme toggle =====
const THEME_CYCLE = ['auto', 'light', 'dark'];
const THEME_ICONS = { auto: '\u25D0', light: '\u2600', dark: '\u263D' };

function applyTheme(theme) {
  if (theme === 'auto') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }
  localStorage.setItem('theme', theme);
  var btn = document.getElementById('theme-toggle');
  if (btn) btn.textContent = THEME_ICONS[theme];
}

document.addEventListener('DOMContentLoaded', function() {
  var current = localStorage.getItem('theme') || 'auto';
  applyTheme(current);
  var btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', function() {
      var cur = localStorage.getItem('theme') || 'auto';
      var next = THEME_CYCLE[(THEME_CYCLE.indexOf(cur) + 1) % THEME_CYCLE.length];
      applyTheme(next);
    });
  }
});

// ===== API =====
const API_BASE = 'https://api.banidb.com/v2';

const NITNEM_IDS = [2, 4, 6, 10, 21, 23];
const OTHER_IDS = [3, 22, 90, 30, 15, 14, 16];
const ALL_IDS = [...NITNEM_IDS, ...OTHER_IDS];

async function cachedFetch(url) {
  const key = 'apicache-' + url;
  const cached = sessionStorage.getItem(key);
  if (cached) return JSON.parse(cached);

  const res = await fetch(url);
  if (!res.ok) throw new Error('API error: ' + res.status);
  const data = await res.json();

  try {
    sessionStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    // sessionStorage full — ignore, will just re-fetch next time
  }
  return data;
}

async function fetchBaaniList() {
  const data = await cachedFetch(API_BASE + '/banis');
  return data.filter(b => ALL_IDS.includes(b.ID));
}

async function fetchBaaniContent(id) {
  return cachedFetch(API_BASE + '/banis/' + id);
}
