import { useColorScheme as useRNColorScheme } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '@/app/providers/ThemeProvider';

/**
 * Use the app theme mode. If a manual override is set (light/dark) it takes precedence.
 * Otherwise falls back to system color scheme.
 */
export function useColorScheme() {
  const ctx = useContext(ThemeContext);
  const system = useRNColorScheme();
	if (ctx && ctx.mode) {
		return ctx.mode === 'system' ? system ?? 'light' : ctx.mode;
	}

	return system ?? 'light';
}
