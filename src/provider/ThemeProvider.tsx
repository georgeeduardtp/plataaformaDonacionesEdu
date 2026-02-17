import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#4caf50', // Verde principal
      light: '#81c784',
      dark: '#388e3c',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff9800', // Naranja complementario
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff',
      paper: '#f5f5f5',
    },
    text: {
      primary: '#213547',
      secondary: '#666666',
    },
    status: {
      active: '#4caf50', // Verde para activo
      inactive: '#f44336', // Rojo para inactivo
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#4caf50', // Verde principal
      light: '#81c784',
      dark: '#388e3c',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff9800', // Naranja complementario
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#ffffff',
    },
    background: {
      default: '#1a1a1a',
      paper: '#242424',
    },
    text: {
      primary: '#ffffff',
      secondary: '#cccccc',
    },
    status: {
      active: '#66bb6a', // Verde más claro para modo oscuro
      inactive: '#ef5350', // Rojo más claro para modo oscuro
    },
  },
});

// Tema por defecto (light)
const theme = lightTheme;

export default theme;