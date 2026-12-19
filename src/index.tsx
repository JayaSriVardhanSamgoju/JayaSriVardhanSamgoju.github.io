import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import './styles/tokens.css';
import './index.css';
import App from './App';
import { ThemeProvider } from './components/ThemeProvider';
import { MotionPreferenceProvider } from './hooks/useMotion';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MotionPreferenceProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MotionPreferenceProvider>
  </React.StrictMode>
);
