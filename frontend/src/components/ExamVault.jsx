// src/components/ExamVault.jsx — The Easter egg on the Revision & Exams page
//
// A tiny, faint "{ }" button sits in the bottom-left corner of the page. Clicking it opens a pop-up
// with a small pixel-art riddle game (PixelVault.jsx). The word spoken at the game's door is tried
// as the vault password (lib/examVault.js decrypts the past papers); the right word reveals the
// hidden past-paper card.

import { useEffect, useState } from 'react';
import PixelVault from './PixelVault';
import { tryOpenVault } from '../lib/examVault';

export default function ExamVault({ onOpen }) {
  const [open, setOpen] = useState(false);

  // A whisper for the curious ones who open DevTools
  useEffect(() => {
    console.log(
      '%c🗝  psst… one exam on this page is locked away. Check the corners.',
      'color:#d4af37;font-weight:600'
    );
  }, []);

  // Escape closes the pop-up
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Called by the game's door. Returns true when the word opens the vault.
  async function handleWord(word) {
    let ok = false;
    try {
      ok = await tryOpenVault(word);
    } catch {
      ok = false;
    }
    if (ok) {
      // Let "the door grinds open" show for a moment, then close and reveal the hidden card
      setTimeout(() => {
        setOpen(false);
        onOpen?.();
      }, 1200);
    }
    return ok;
  }

  const trigger = (
    <button type="button" className="vault-trigger" onClick={() => setOpen(true)} aria-label="Secret">
      {'{ }'}
    </button>
  );

  if (!open) return trigger;

  return (
    <>
      {trigger}
      <div className="vault-backdrop" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <section className="vault-terminal" role="dialog" aria-modal="true" aria-labelledby="vault-title">
          <div className="vault-terminal-bar">
            <span className="vault-dot" />
            <span className="vault-dot" />
            <span className="vault-dot" />
            <span id="vault-title" className="vault-terminal-title">the-vault.exe</span>
            <button type="button" className="vault-close" onClick={() => setOpen(false)} aria-label="Close the game">
              ×
            </button>
          </div>
          <div className="vault-terminal-body">
            <PixelVault onSubmitWord={handleWord} />
          </div>
        </section>
      </div>
    </>
  );
}
