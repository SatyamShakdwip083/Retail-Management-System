/**
 * Theme configuration - customizable via localStorage or env
 */
export const themes = {
  default: {
    name: 'Default',
    primary: '#6366f1',
    secondary: '#8b5cf6',
    background: '#f8fafc',
    surface: '#ffffff',
  },
  ocean: {
    name: 'Ocean',
    primary: '#0ea5e9',
    secondary: '#06b6d4',
    background: '#f0f9ff',
    surface: '#ffffff',
  },
  forest: {
    name: 'Forest',
    primary: '#22c55e',
    secondary: '#16a34a',
    background: '#f0fdf4',
    surface: '#ffffff',
  },
  sunset: {
    name: 'Sunset',
    primary: '#f97316',
    secondary: '#ea580c',
    background: '#fff7ed',
    surface: '#ffffff',
  },
};

export const getTheme = () => {
  const stored = localStorage.getItem('theme') || 'default';
  return themes[stored] || themes.default;
};

export const setTheme = (key) => {
  const t = themes[key] || themes.default;
  localStorage.setItem('theme', key);
  document.documentElement.style.setProperty('--color-primary', t.primary);
  document.documentElement.style.setProperty('--color-secondary', t.secondary);
  document.documentElement.style.setProperty('--color-background', t.background);
  document.documentElement.style.setProperty('--color-surface', t.surface);
  return t;
};
