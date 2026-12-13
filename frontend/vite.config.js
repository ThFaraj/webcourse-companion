// vite.config.js — Vite Build Configuration (React Lecture 1)
// On Firebase there is no Express API: the site talks to Firebase directly (see src/firebase.js).
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Link previews need the full site address (e.g. https://my-project.web.app/og-image.png).
// It comes from SITE_URL if set, otherwise from the default Firebase project in ../.firebaserc,
// which `npx firebase use --add` creates. Without either, the tags fall back to relative paths.
function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  try {
    const rc = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', '.firebaserc'), 'utf8'));
    const id = rc.projects && rc.projects.default;
    if (id && /^[a-z0-9-]+$/.test(id)) return `https://${id}.web.app`;
  } catch {
    // no .firebaserc yet
  }
  return '';
}

const shareTags = {
  name: 'share-tags',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl()),
};

export default defineConfig({
  plugins: [react(), shareTags],
  server: {
    port: 5173,
  },
  build: {
    // course.json (all lectures and questions) is one large chunk on purpose; it is cached by browsers
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Keep libraries in their own files so a course update doesn't re-download them
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) return 'firebase';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react';
        },
      },
    },
  },
});
