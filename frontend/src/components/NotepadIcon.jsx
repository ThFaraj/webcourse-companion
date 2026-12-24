// src/components/NotepadIcon.jsx — A spiral notepad with a pencil across it, for the "Add note" buttons.
// `cord` adds the little gold cord it hangs from beside a slide section. The cover strip takes the
// module's colour; the rest is the same in light and dark mode.

export default function NotepadIcon({ cord = false }) {
  return (
    <svg className="notepad-icon" viewBox={cord ? '0 0 60 66' : '4 8 48 56'} aria-hidden="true" focusable="false">
      {cord && (
        <path d="M27 13 C30 3 46 2 59 7" fill="none" stroke="#d4af37" strokeWidth="1.8" strokeLinecap="round" />
      )}

      {/* Back pages, then the top page */}
      <rect x="9.5" y="16.5" width="36" height="44" rx="4" fill="#d9cda6" />
      <rect x="7" y="14" width="36" height="44" rx="4" fill="#fffaea" stroke="#c9b98a" strokeWidth=".8" />
      <path d="M7 18 a4 4 0 0 1 4-4 h28 a4 4 0 0 1 4 4 v6 H7z" fill="var(--mod-banner, #3f3f47)" />
      <path d="M7 24 h36" stroke="#d4af37" strokeWidth="1.2" />

      {/* Ruled lines */}
      <g stroke="#b9c7dc" strokeWidth="1.3" strokeLinecap="round">
        <path d="M12.5 31.5 h25 M12.5 37.5 h25 M12.5 43.5 h17 M12.5 49.5 h11" />
      </g>

      {/* Spiral */}
      <g fill="none" stroke="#e0bd4f" strokeWidth="2" strokeLinecap="round">
        <path d="M13.5 18.5 v-7 M20 18.5 v-7 M26.5 18.5 v-7 M33 18.5 v-7 M37.5 18.5 v-7" />
      </g>

      {/* Pencil: eraser, metal band, body with a lit side, wood, lead */}
      <g className="notepad-pencil" transform="rotate(38 38 42)">
        <path d="M34.6 20.5 a3.4 3.4 0 0 1 6.8 0 v2.5 h-6.8z" fill="#e58a8f" />
        <rect x="34.6" y="22.6" width="6.8" height="3.4" fill="#c3c8d0" />
        <rect x="34.6" y="26" width="6.8" height="24" fill="#f0ae24" />
        <rect x="34.6" y="26" width="2.3" height="24" fill="#ffd15c" />
        <rect x="39.3" y="26" width="2.1" height="24" fill="#cf8a12" />
        <path d="M34.6 50 h6.8 L38 60z" fill="#f3d6ab" />
        <path d="M36.7 56.2 h2.6 L38 60z" fill="#2b2b30" />
      </g>
    </svg>
  );
}
