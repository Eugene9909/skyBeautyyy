import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

type Mode = 'light' | 'dark' | 'system';

type ThemeContextType = {
  mode: Mode;
  setMode: (m: Mode) => void;
  resolvedScheme: 'light' | 'dark';
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeMode must be used within ThemeProvider');
  }
  return ctx;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useRNColorScheme() ?? 'light';
  const [mode, setMode] = useState<Mode>('system');

  const resolvedScheme = useMemo(() => (mode === 'system' ? system : mode), [mode, system]) as 'light' | 'dark';

  return (
    <ThemeContext.Provider value={{ mode, setMode, resolvedScheme }}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
