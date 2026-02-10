document.addEventListener('DOMContentLoaded', async () => {
  const listEl = document.getElementById('baani-list');
  const loadingEl = document.getElementById('loading');

  try {
    const allBaanis = await fetchBaaniList();

    // Build a lookup by ID
    const byId = {};
    allBaanis.forEach(b => { byId[b.ID] = b; });

    loadingEl.remove();

    // Render Nitnem section
    const nitnemLabel = document.createElement('div');
    nitnemLabel.className = 'section-label';
    nitnemLabel.textContent = 'Nitnem';
    listEl.appendChild(nitnemLabel);

    NITNEM_IDS.forEach(id => {
      const b = byId[id];
      if (b) listEl.appendChild(createCard(b));
    });

    // Divider
    const hr = document.createElement('hr');
    hr.className = 'section-divider';
    listEl.appendChild(hr);

    // Render Other section
    const otherLabel = document.createElement('div');
    otherLabel.className = 'section-label';
    otherLabel.textContent = 'Other Baanis';
    listEl.appendChild(otherLabel);

    OTHER_IDS.forEach(id => {
      const b = byId[id];
      if (b) listEl.appendChild(createCard(b));
    });
  } catch (err) {
    console.error(err);
    loadingEl.className = 'error-msg';
    loadingEl.textContent = 'Failed to load. Check your connection.';
  }
});

function createCard(baani) {
  const a = document.createElement('a');
  a.href = 'baaniFullView.html?id=' + baani.ID;
  a.className = 'baani-card';
  a.textContent = baani.gurmukhiUni;
  return a;
}
