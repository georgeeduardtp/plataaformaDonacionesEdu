import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CssBaseline from '@mui/material/CssBaseline'
import CustomThemeProvider from './context/ThemeContext.tsx'
import MUIThemeProvider from './components/MUIThemeProvider.tsx'
import LanguageProvider from './context/LanguageContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <CustomThemeProvider>
        <MUIThemeProvider>
          <CssBaseline />
          <App />
        </MUIThemeProvider>
      </CustomThemeProvider>
    </LanguageProvider>
  </StrictMode>,
)
