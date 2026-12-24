// src/main.jsx — Application Entry Point (React Lectures 1, 8 & 9)
// Wraps <App /> with BrowserRouter (routing), ThemeProvider (dark/light), and AuthProvider (JWT).

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import App from './App';
import { installGlobalErrorHandlers } from './lib/monitoring';
// Aref Ruqaa (bold, Arabic letters only): calligraphy font for the du'a card in the home hero.
// Installed from npm, so the font files ship with the site instead of loading from Google.
import '@fontsource/aref-ruqaa/arabic-700.css';
// Chakra Petch (bold, Latin letters only): the module titles on the home cards.
import '@fontsource/chakra-petch/latin-700.css';
import './styles/main.css';
// Visual polish on top of main.css: one shared look for the home page, lectures, labs and exams
import './styles/polish.css';

// Report crashes anywhere on the site (see lib/monitoring.js — no account details are sent)
installGlobalErrorHandlers();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
