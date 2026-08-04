import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';

import { syncDocumentLocale, useLocaleStore } from '@/i18n';
import {
  resolveTheme,
  useThemeStore,
  type ResolvedTheme
} from '@/store/useThemeStore';

const THEME_COLOR: Record<ResolvedTheme, string> = {
  light: '#f4f6f9',
  dark: '#0d1117',
  'sci-fi': '#070a10'
};

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <>
      <LocaleEffects />
      <ThemeEffects />
      {children}
    </>
  );
}

function LocaleEffects() {
  const locale = useLocaleStore((state) => state.locale);

  useEffect(() => {
    syncDocumentLocale(locale);
  }, [locale]);

  return null;
}

function ThemeEffects() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = resolveTheme(theme);
      document.documentElement.setAttribute('data-theme', resolved);
      updateThemeColor(THEME_COLOR[resolved]);
    };

    apply();

    if (theme === 'system' && mediaQuery && typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', apply);
      return () => mediaQuery.removeEventListener('change', apply);
    }

    return undefined;
  }, [theme]);

  return null;
}

function updateThemeColor(color: string): void {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = color;
}
