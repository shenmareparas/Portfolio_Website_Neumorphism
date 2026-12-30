(() => {
  const key = 'portfolio-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  function read() {
    try {
      const saved = localStorage.getItem(key);
      preference = ['dark', 'light'].includes(saved) ? saved : 'system';
    } catch { /* Storage may be disabled. Keep the current page preference. */ }
  }
  function apply() {
    const dark = preference === 'system' ? system.matches : preference === 'dark';
    document.body.classList.toggle('white-version', !dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    document.querySelectorAll('#theme-picker button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.theme === preference));
    });
  }
  read();
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('#theme-picker').addEventListener('click', event => {
      const button = event.target.closest('button[data-theme]');
      if (!button) return;
      preference = button.dataset.theme;
      apply();
      try { localStorage.setItem(key, preference); } catch {}
    });
  });
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { read(); apply(); }
  });
})();
