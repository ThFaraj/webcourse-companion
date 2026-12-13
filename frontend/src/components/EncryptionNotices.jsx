// src/components/EncryptionNotices.jsx — The pieces every encryption screen shares:
//   <NoKeyRecoveryWarning />  the "your key can't be recovered — store it safely" warning
//   <Modal />                 a pop-up window (dialog) over the page
//   <EncryptionChoiceDialog/> "Do you want end-to-end encryption?" — shown at registration and
//                             at the first sign-in; encryption is optional

import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SHOW_PRIVACY_PAGE } from '../config';

export function NoKeyRecoveryWarning({ compact = false }) {
  return (
    <div className="alert alert-warning key-warning" role="note">
      <strong>⚠ Your encryption key cannot be recovered.</strong>{' '}
      {compact ? (
        <>
          If you lose both your passphrase and your recovery code, nobody — not you, not us — can unlock your data
          again. Store both in a safe place.
        </>
      ) : (
        <>
          Your data is locked with a key that only your <strong>passphrase</strong> and your{' '}
          <strong>recovery code</strong> can open. We never see either of them, so we cannot reset them or recover
          your key. If you lose <strong>both</strong>, your encrypted notes, progress, exam results and lab code are
          gone for good.
          <br />
          <strong>Store your passphrase and recovery code in a safe place</strong> — for example a password manager,
          or written on paper and kept somewhere secure at home. Don&rsquo;t keep them only on this device.
        </>
      )}
    </div>
  );
}

// A pop-up window. `onClose` is optional: without it the window can't be dismissed (a choice is required).
export function Modal({ titleId, onClose, children }) {
  const box = useRef(null);

  useEffect(() => {
    // Move keyboard focus into the window, and close it with Escape when that is allowed
    const first = box.current?.querySelector('button, input, select, textarea, a[href]');
    first?.focus();
    function onKey(e) {
      if (e.key === 'Escape' && onClose) onClose();
    }
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // the page behind doesn't scroll
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="modal-card card" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={box}>
        {onClose && (
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

export function EncryptionChoiceDialog({ onYes, onNo, onClose, busy = false, error = '' }) {
  return (
    <Modal titleId="enc-choice-title" onClose={onClose}>
      <div className="section-stack">
        <h2 id="enc-choice-title" style={{ margin: 0 }}>
          🔒 Turn on end-to-end encryption?
        </h2>
        <p style={{ margin: 0 }}>
          It&rsquo;s optional. You can change your mind any time in <strong>Account settings</strong>.
        </p>
        <div className="enc-compare">
          <div>
            <h3>With encryption</h3>
            <ul className="bullet-list">
              <li>
                Your name, student ID, notes, progress, exam results and lab code are locked on your device before
                they are saved. <strong>Only you</strong> can read them — not the site owner, not Google.
              </li>
              <li>You choose a passphrase and type it once on each new device.</li>
            </ul>
          </div>
          <div>
            <h3>Without encryption</h3>
            <ul className="bullet-list">
              <li>Your data is still private to your account — other students can&rsquo;t see it.</li>
              <li>The site owner could technically see it in the database.</li>
              <li>Nothing extra to remember.</li>
            </ul>
          </div>
        </div>
        <NoKeyRecoveryWarning />
        {SHOW_PRIVACY_PAGE && (
          <p className="muted" style={{ margin: 0 }}>
            <Link to="/privacy" target="_blank">
              How your data is stored
            </Link>
          </p>
        )}
        {error && <div className="alert alert-error">{error}</div>}
        <div className="toolbar modal-actions">
          <button type="button" className="btn btn-outline" onClick={onNo} disabled={busy}>
            Not now
          </button>
          <button type="button" className="btn btn-primary" onClick={onYes} disabled={busy}>
            Yes, encrypt my data
          </button>
        </div>
      </div>
    </Modal>
  );
}
