import type { PropsWithChildren } from 'react';
import { FluentProvider } from '@fluentui/react-components';
import { ThemeContext } from '../contexts/ThemeContext';
import { useThemeProvider } from '../hooks/useThemeProvider';

export function ThemeProvider({ children }: PropsWithChildren) {
  const themeContext = useThemeProvider();

  return (
    <ThemeContext.Provider value={themeContext}>
      <FluentProvider theme={themeContext.themeStyles}>
        <div data-theme={themeContext.currentTheme} className="theme-root">
          {children}
        </div>
      </FluentProvider>
    </ThemeContext.Provider>
  );
}
