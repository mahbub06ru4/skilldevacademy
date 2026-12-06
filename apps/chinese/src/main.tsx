import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { PrefsProvider } from '@/lib/prefs-context';
import { App } from '@/app/App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <PrefsProvider>
        <App />
      </PrefsProvider>
    </HashRouter>
  </StrictMode>,
);

// Fonts are loaded after the app has rendered; text shows in the system font first, then swaps (font-display: swap).
void import('./fonts.css');
