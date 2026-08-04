import { THEMES, type Theme, useThemeStore } from '@/store/useThemeStore';
import { useTranslator } from '@/i18n';

export function ThemeSwitcher() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const t = useTranslator();

  return (
    <label className="locale-switcher">
      <span className="locale-switcher-label">{t('theme.switcherLabel')}</span>
      <select
        aria-label={t('theme.switcherLabel')}
        value={theme}
        onChange={(event) => setTheme(event.target.value as Theme)}
      >
        {THEMES.map((value) => (
          <option key={value} value={value}>
            {t(`theme.${value}`)}
          </option>
        ))}
      </select>
    </label>
  );
}
