import { create } from 'zustand';

export const THEMES = ['system', 'light', 'dark', 'sci-fi'] as const;

export type Theme = (typeof THEMES)[number];

/** The concrete palette applied to the DOM (`sci-fi` resolves to itself). */
export type ResolvedTheme = 'light' | 'dark' | 'sci-fi';

export const DEFAULT_THEME: Theme = 'system';
export const THEME_STORAGE_KEY = 'dcmconverter.theme';

interface ThemeStore {
  theme: Theme;
  setTheme(theme: Theme): void;
}

export function isTheme(value: unknown): value is Theme {
  return THEMES.includes(value as Theme);
}

export function normalizeTheme(value: unknown): Theme {
  return isTheme(value) ? value : DEFAULT_THEME;
}

/** Resolve `system` to light/dark based on the OS preference. */
export function resolveSystemTheme(
  prefersDark = getSystemPrefersDark()
): Exclude<ResolvedTheme, 'sci-fi'> {
  return prefersDark ? 'dark' : 'light';
}

export function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === 'system') {
    return resolveSystemTheme();
  }
  return theme;
}

function getSystemPrefersDark(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: readStoredTheme(),
  setTheme: (theme) => {
    const normalized = normalizeTheme(theme);
    persistTheme(normalized);
    set({ theme: normalized });
  }
}));

function readStoredTheme(): Theme {
  if (typeof window === 'undefined') {
    return DEFAULT_THEME;
  }

  try {
    return normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return DEFAULT_THEME;
  }
}

function persistTheme(theme: Theme): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Best effort only.
  }
}
