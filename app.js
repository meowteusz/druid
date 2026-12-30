{
  const KEY = 'druid-gear';
  let have = {};
  try { have = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  for (const box of document.querySelectorAll('input[type=checkbox]')) {
    box.checked = !!have[box.id];
    box.addEventListener('change', () => {
      have[box.id] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(have)); } catch {}
    });
  }
}
