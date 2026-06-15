import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// ! — non-null assertion: знаємо що #root є в index.html
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
