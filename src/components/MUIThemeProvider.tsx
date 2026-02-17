import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme } from '../provider/ThemeProvider';
import { useTheme } from '../context/ThemeContext';

interface MUIThemeProviderProps {
  children: React.ReactNode;
}

const MUIThemeProvider: React.FC<MUIThemeProviderProps> = ({ children }) => {
  const { theme } = useTheme();
  
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={currentTheme}>
      {children}
    </ThemeProvider>
  );
};

export default MUIThemeProvider;