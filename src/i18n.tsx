import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'ar';
export type ThemeMode = 'dark' | 'light';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  isRtl: boolean;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const AppContext = createContext<AppContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  isRtl: false,
  theme: 'dark',
  setTheme: () => {},
  toggleTheme: () => {},
  isDark: true,
});

export const AppSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('appsleuth_lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('appsleuth_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('appsleuth_lang', next);
    } catch {
      // ignore storage errors
    }
  };

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
    try {
      localStorage.setItem('appsleuth_theme', next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const isRtl = lang === 'ar';
  const isDark = theme === 'dark';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [lang, isRtl, isDark]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        isRtl,
        theme,
        setTheme,
        toggleTheme,
        isDark,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppSettings = () => useContext(AppContext);
export const useLang = () => useAppSettings();
