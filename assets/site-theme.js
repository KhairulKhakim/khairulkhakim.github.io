(function () {
  "use strict";
const themes = {
  default: {
    '--green': '#5cb85c',
    '--green-dark': '#3a7d3a',
    '--green-light': '#e8f5e8',
    '--green-mid': '#7ecb7e',
    '--lime': '#84cc16',
    '--lime-light': '#f0fdf0',
    '--black': '#0f1117',
    '--dark': '#1a1f2e',
    '--gray-700': '#374151',
    '--gray-500': '#6b7280',
    '--gray-300': '#d1d5db',
    '--white': '#ffffff',
    '--gray-100': '#f3f4f6',
    '--card-radius': '16px',
  },
  apple: {
    '--green': '#0066cc',
    '--green-dark': '#0055ad',
    '--green-light': '#f5f5f7',
    '--green-mid': '#2997ff',
    '--lime': '#0066cc',
    '--lime-light': '#f5f5f7',
    '--black': '#1d1d1f',
    '--dark': '#1d1d1f',
    '--gray-700': '#333333',
    '--gray-500': '#59595e',
    '--gray-300': '#e0e0e0',
    '--white': '#ffffff',
    '--gray-100': '#f5f5f7',
    '--card-radius': '18px',
  },
  dark: {
    '--green': '#0066cc',
    '--green-dark': '#4da6ff',
    '--green-light': '#262936',
    '--green-mid': '#4da6ff',
    '--lime': '#4da6ff',
    '--lime-light': '#18181b',
    '--black': '#0a0a0c',
    '--dark': '#f5f5f7',
    '--gray-700': '#e4e4e7',
    '--gray-500': '#b8b8c0',
    '--gray-300': '#323238',
    '--white': '#111113',
    '--gray-100': '#18181b',
    '--card-radius': '16px',
  },
  blue: {
    '--green': '#3b82f6',
    '--green-dark': '#1d4ed8',
    '--green-light': '#dbeafe',
    '--green-mid': '#60a5fa',
    '--lime': '#0ea5e9',
    '--lime-light': '#eff6ff',
    '--black': '#0f1117',
    '--dark': '#1e3a5f',
    '--gray-700': '#374151',
    '--gray-500': '#6b7280',
    '--gray-300': '#d1d5db',
    '--white': '#ffffff',
    '--gray-100': '#f0f4ff',
    '--card-radius': '16px',
  },
  purple: {
    '--green': '#8b5cf6',
    '--green-dark': '#6d28d9',
    '--green-light': '#ede9fe',
    '--green-mid': '#a78bfa',
    '--lime': '#7c3aed',
    '--lime-light': '#f5f3ff',
    '--black': '#0f1117',
    '--dark': '#2e1065',
    '--gray-700': '#374151',
    '--gray-500': '#6b7280',
    '--gray-300': '#d1d5db',
    '--white': '#ffffff',
    '--gray-100': '#f5f3ff',
    '--card-radius': '16px',
  },
  orange: {
    '--green': '#f97316',
    '--green-dark': '#c2410c',
    '--green-light': '#ffedd5',
    '--green-mid': '#fb923c',
    '--lime': '#ea580c',
    '--lime-light': '#fff7ed',
    '--black': '#0f1117',
    '--dark': '#431407',
    '--gray-700': '#374151',
    '--gray-500': '#6b7280',
    '--gray-300': '#d1d5db',
    '--white': '#ffffff',
    '--gray-100': '#fff7ed',
    '--card-radius': '16px',
  },
  rose: {
    '--green': '#f43f5e',
    '--green-dark': '#be123c',
    '--green-light': '#ffe4e6',
    '--green-mid': '#fb7185',
    '--lime': '#e11d48',
    '--lime-light': '#fff1f2',
    '--black': '#0f1117',
    '--dark': '#4c0519',
    '--gray-700': '#374151',
    '--gray-500': '#6b7280',
    '--gray-300': '#d1d5db',
    '--white': '#ffffff',
    '--gray-100': '#fff1f2',
    '--card-radius': '16px',
  },
};

  const root = document.documentElement;
  let currentTheme = 'default';
  const validTheme = name => Object.prototype.hasOwnProperty.call(themes, name);

  function readSavedTheme() {
    try { return localStorage.getItem('selectedTheme'); }
    catch (_) { return null; }
  }

  function updateOptions() {
    document.querySelectorAll('.theme-opt').forEach(option => {
      const active = option.id === 'opt-' + currentTheme;
      option.classList.toggle('active', active);
      option.setAttribute('aria-pressed', String(active));
    });
  }

  function applyTheme(name, persist = true) {
    currentTheme = validTheme(name) ? name : 'default';
    const theme = themes[currentTheme];
    root.setAttribute('data-theme', currentTheme);
    Object.entries(theme).forEach(([property, value]) => root.style.setProperty(property, value));
    const aliases = {
      '--ink': currentTheme === 'dark' ? theme['--dark'] : theme['--black'],
      '--text': theme['--gray-700'],
      '--muted': theme['--gray-500'],
      '--line': theme['--gray-300'],
      '--surface': theme['--gray-100'],
    };
    Object.entries(aliases).forEach(([property, value]) => root.style.setProperty(property, value));
    root.style.colorScheme = currentTheme === 'dark' ? 'dark' : 'light';
    if (persist) {
      try { localStorage.setItem('selectedTheme', currentTheme); } catch (_) {}
    }
    updateOptions();
  }

  function closeThemePanel(returnFocus = false) {
    const panel = document.getElementById('themePanel');
    const button = document.getElementById('themeToggleBtn');
    if (!panel || !button) return;
    panel.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    if (returnFocus) button.focus();
  }

  function toggleThemePanel() {
    const panel = document.getElementById('themePanel');
    const button = document.getElementById('themeToggleBtn');
    if (!panel || !button) return;
    const open = panel.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  }

  window.applyTheme = applyTheme;
  window.toggleThemePanel = toggleThemePanel;

  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const savedTheme = readSavedTheme();
  applyTheme(validTheme(urlTheme) ? urlTheme : savedTheme, validTheme(urlTheme));

  document.addEventListener('DOMContentLoaded', updateOptions);
  document.addEventListener('click', event => {
    const picker = document.querySelector('.theme-picker');
    if (picker && !picker.contains(event.target)) closeThemePanel();
  });
  document.addEventListener('keydown', event => {
    const panel = document.getElementById('themePanel');
    if (event.key === 'Escape' && panel?.classList.contains('open')) closeThemePanel(true);
  });
  window.addEventListener('storage', event => {
    if (event.key === 'selectedTheme' || event.key === null) applyTheme(event.newValue, false);
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyTheme(readSavedTheme(), false);
  });

})();
