/* Shared theme, including standalone project maps. */
(() => {
  const key = 'ai4codev-theme';
  const root = document.documentElement;
  let mode = 'light';
  try { mode = localStorage.getItem(key) === 'dark' ? 'dark' : 'light'; } catch (_) {}
  if (window.parent !== window) { try { mode = window.parent.document.documentElement.dataset.theme || mode; } catch (_) {} }
  function apply(value) {
    mode = value === 'dark' ? 'dark' : 'light';
    root.dataset.theme = mode;
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.setAttribute('aria-pressed', String(mode === 'dark'));
      button.setAttribute('aria-label', mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      button.title = button.getAttribute('aria-label');
    }
    document.querySelectorAll('iframe').forEach(frame => { try { frame.contentDocument.documentElement.dataset.theme = mode; } catch (_) {} });
  }
  apply(mode);
  document.addEventListener('DOMContentLoaded', () => {
    apply(mode);
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      apply(mode === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, mode); } catch (_) {}
    });
  });
  window.addEventListener('storage', e => { if (e.key === key) apply(e.newValue); });
})();
