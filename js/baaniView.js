// --- NoSleep: keep screen awake ---
let noSleep = null;

function enableNoSleep() {
  if (noSleep) return;
  try {
    noSleep = new NoSleep();
    noSleep.enable();
  } catch (e) {
    console.warn('NoSleep failed:', e);
  }
}

// Enable on first user interaction (required by browsers)
document.addEventListener('click', enableNoSleep, { once: true });
document.addEventListener('touchstart', enableNoSleep, { once: true });

// --- Main logic ---
document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const baaniId = params.get('id');

  if (!baaniId) {
    window.location.href = 'index.html';
    return;
  }

  const titleEl = document.getElementById('baani-title');
  const container = document.getElementById('chunks-container');
  const loadingEl = document.getElementById('loading');

  try {
    const data = await fetchBaaniContent(baaniId);

    // Set title
    titleEl.textContent = data.baniInfo.unicode;

    // Filter to content verses only (skip headers)
    const verses = data.verses.filter(v => v.header === 0);

    if (verses.length === 0) {
      loadingEl.className = 'error-msg';
      loadingEl.textContent = 'No verses found for this baani.';
      return;
    }

    // Chunk the verses into ~10 groups
    const chunks = chunkVerses(verses, 10);

    loadingEl.remove();

    // Render buttons
    chunks.forEach(chunk => {
      const btn = document.createElement('button');
      btn.className = 'chunk-btn';
      btn.textContent = chunk.text;

      btn.addEventListener('click', () => {
        btn.classList.toggle('completed');
      });

      container.appendChild(btn);
    });
  } catch (err) {
    console.error(err);
    loadingEl.className = 'error-msg';
    loadingEl.textContent = 'Failed to load. Check your connection.';
  }
});

function chunkVerses(verses, target) {
  const numChunks = Math.min(target, verses.length);
  const chunks = [];
  const base = Math.floor(verses.length / numChunks);
  const extra = verses.length % numChunks;
  let idx = 0;

  for (let i = 0; i < numChunks; i++) {
    const size = base + (i < extra ? 1 : 0);
    const slice = verses.slice(idx, idx + size);
    const pick = slice[Math.floor(Math.random() * slice.length)];

    chunks.push({
      text: pick.verse.verse.unicode
    });

    idx += size;
  }

  return chunks;
}
