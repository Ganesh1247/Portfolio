import { useEffect, useState } from 'react';

export type PortfolioTheme = 'light' | 'black';

export function useTheme() {
  const [theme, setTheme] = useState<PortfolioTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('kg-editorial-theme');
    return saved === 'black' ? 'black' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'black') {
      root.classList.add('theme-black');
    } else {
      root.classList.remove('theme-black');
    }
    window.localStorage.setItem('kg-editorial-theme', theme);
  }, [theme]);

  return { theme, setTheme };
}
