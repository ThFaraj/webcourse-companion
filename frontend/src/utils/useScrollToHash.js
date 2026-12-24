// src/utils/useScrollToHash.js — Opens a page at one part of it, e.g. /modules/css3/lectures/css-l1#sec-3
// The course content loads after the page does, so the browser can't jump there by itself.

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollToHash(ready) {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!ready || !hash) return undefined;
    // Short wait: the lab page first scrolls its workspace into view
    const timer = setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      const pane = el.closest('.lab-story-scroll');
      if (pane && pane.scrollHeight > pane.clientHeight) {
        pane.scrollTop += el.getBoundingClientRect().top - pane.getBoundingClientRect().top - 12;
      } else {
        const header = document.querySelector('.site-header');
        const offset = (header ? header.getBoundingClientRect().height : 64) + 12;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset });
      }
      el.classList.add('is-note-target');
    }, 150);
    const done = setTimeout(() => {
      document.querySelectorAll('.is-note-target').forEach((el) => el.classList.remove('is-note-target'));
    }, 2600);
    return () => {
      clearTimeout(timer);
      clearTimeout(done);
    };
  }, [ready, hash, key]);
}
