import { useMemo } from 'react';
import { useTheme as useNextTheme } from 'next-themes';

export const useTheme = () => {
  const { theme, resolvedTheme, setTheme } = useNextTheme();
  const isDark = resolvedTheme === 'dark';

  return useMemo(
    () => ({
      theme: resolvedTheme || theme || 'light',
      isDark,
      setTheme,
      toggleTheme: () => setTheme(isDark ? 'light' : 'dark'),
    }),
    [theme, resolvedTheme, isDark, setTheme],
  );
};
