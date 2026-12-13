// src/utils/usePageTitle.js — Sets the browser tab title for the current page (React L7: useEffect)
// usePageTitle('Notes') → "Notes · WebCourse Companion". Pass null while data is still loading.

import { useEffect } from 'react';

export const SITE_NAME = 'WebCourse Companion';

export function usePageTitle(title) {
  useEffect(() => {
    if (title === null || title === undefined) return;
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
