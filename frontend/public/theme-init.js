// Apply the saved light/dark theme before the first paint (dark is the default for new visitors).
// Kept as a file (not an inline <script>) so the Content-Security-Policy can stay strict.
try {
  document.documentElement.setAttribute('data-theme', localStorage.getItem('swe381_theme_v2') || 'dark');
} catch (e) {
  document.documentElement.setAttribute('data-theme', 'dark');
}
