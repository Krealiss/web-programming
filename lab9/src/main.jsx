import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App';

// createTheme без аргументів = стандартна MUI тема
const theme = createTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* скидає стилі браузера, як normalize.css */}
      <App />
    </ThemeProvider>
  </StrictMode>
);
