// src/components/AccountGate.jsx — The steps between "signed in" and "using the site"
//   verify — confirm the email address (email/password accounts only)
//   choose — a pop-up window: turn on end-to-end encryption? (optional; asked once)
//   setup  — choose a passphrase for end-to-end encryption, then save the recovery code
//   unlock — type the passphrase on a new device (or use the recovery code, or start over)
// <SetupStep inSettings /> is also used on the Account settings page to turn encryption on later.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MIN_PASSPHRASE_LENGTH } from '../lib/cryptoVault';
import { usePageTitle } from '../utils/usePageTitle';
import { EncryptionChoiceDialog, NoKeyRecoveryWarning } from './EncryptionNotices';
import { SHOW_PRIVACY_PAGE } from '../config';

function checkNewPassphrase(pass, confirm) {
  if (pass.length < MIN_PASSPHRASE_LENGTH) {
    return `Use at least ${MIN_PASSPHRASE_LENGTH} characters. A short sentence you will remember works well.`;
  }
  if (pass !== confirm) return 'The two passphrases do not match.';
  return '';
}

export function RecoveryCodeCard({ code, onDone, doneLabel = 'I saved my recovery code — continue' }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function download() {
    const text = `WebCourse Companion — recovery code\n\n${code}\n\nKeep this somewhere safe. It unlocks your encrypted notes and progress if you forget your passphrase.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'webcourse-companion-recovery-code.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="form-grid">
      <div className="alert alert-success">Your private data is now encrypted. One last step:</div>
      <p>
        This is your <strong>recovery code</strong>. If you ever forget your passphrase, it is the only way back into
        your notes and progress. It is shown <strong>once</strong> — we cannot show it again or reset it for you.
      </p>
      <p>
        <strong>Store it in a safe place now</strong>: save it in a password manager, or download it and keep a
        printed copy somewhere secure. Keep it separate from this device.
      </p>
      <code className="recovery-code" aria-label="Recovery code">
        {code}
      </code>
      <div className="toolbar">
        <button type="button" className="btn btn-outline btn-sm" onClick={copy}>
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={download}>
          Download as a text file
        </button>
      </div>
      <label className="check-row">
        <input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} />
        <span>I have stored my recovery code in a safe place.</span>
      </label>
      <button type="button" className="btn btn-primary" disabled={!saved} onClick={onDone}>
        {doneLabel}
      </button>
    </div>
  );
}

function VerifyStep() {
  const { user, resendVerification, checkVerified, logout } = useAuth();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(action, okMessage) {
    setError('');
    setNotice('');
    setBusy(true);
    try {
      await action();
      if (okMessage) setNotice(okMessage);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1 id="gate-heading">Confirm your email</h1>
      <p className="muted">
        We sent a link to <strong>{user.email}</strong>. Open it to confirm the address is yours, then come back here.
        Check your spam folder if you can&rsquo;t see it.
      </p>
      {error && <div className="alert alert-error">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      <div className="form-grid">
        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => run(checkVerified)}>
          I&rsquo;ve confirmed my email
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          disabled={busy}
          onClick={() => run(resendVerification, 'A new link is on its way.')}
        >
          Send the link again
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={logout}>
          Sign out
        </button>
      </div>
    </>
  );
}

export function SetupStep({ startOver = false, onCancel, inSettings = false, onDone }) {
  const { createPrivateVault, declineEncryption, logout } = useAuth();
  const [understood, setUnderstood] = useState(false);
  const [pass, setPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [typedDelete, setTypedDelete] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = checkNewPassphrase(pass, confirm);
    if (problem) {
      setError(problem);
      return;
    }
    if (!understood) {
      setError('Please confirm that you understand your encryption key cannot be recovered.');
      return;
    }
    if (startOver && typedDelete !== 'DELETE') {
      setError('Type DELETE to confirm that your old encrypted data will be erased.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      setResult(await createPrivateVault(pass, { startOver }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function skip() {
    setBusy(true);
    try {
      await declineEncryption();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const Heading = inSettings ? 'h3' : 'h1';

  if (result) {
    return (
      <>
        <Heading id={inSettings ? "enc-setup-heading" : "gate-heading"}>Save your recovery code</Heading>
        <RecoveryCodeCard
          code={result.recoveryCode}
          onDone={() =>
            result
              .finish()
              .then(() => onDone?.())
              .catch((err) => setError(err.message))
          }
        />
        {error && <div className="alert alert-error">{error}</div>}
      </>
    );
  }

  return (
    <>
      <Heading id={inSettings ? "enc-setup-heading" : "gate-heading"}>{startOver ? 'Start over with a new passphrase' : 'Protect your study data'}</Heading>
      {startOver ? (
        <div className="alert alert-error">
          Without your passphrase or recovery code your old notes, progress, exam attempts and lab code can&rsquo;t be
          decrypted by anyone. Starting over <strong>permanently deletes</strong> them and gives you an empty account.
        </div>
      ) : (
        <p className="muted">
          Your notes, progress, exam results, lab code, name and student ID are encrypted on this device before they are
          saved, so <strong>only you</strong> can read them — not the site owner, not Google. Choose a passphrase to lock
          them. You type it once on each new device.{' '}
          {SHOW_PRIVACY_PAGE && <Link to="/privacy">How this works</Link>}
        </p>
      )}
      {!startOver && <NoKeyRecoveryWarning />}
      {error && <div className="alert alert-error">{error}</div>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="vault-pass">Passphrase</label>
          <input
            id="vault-pass"
            type="password"
            autoComplete="new-password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            minLength={MIN_PASSPHRASE_LENGTH}
            required
          />
          <small className="muted">
            At least {MIN_PASSPHRASE_LENGTH} characters. Use something different from your login password.
          </small>
        </div>
        <div className="field">
          <label htmlFor="vault-confirm">Type it again</label>
          <input
            id="vault-confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>
        <label className="check-row">
          <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} />
          <span>
            I understand that if I lose both my passphrase and my recovery code, my encryption key and my encrypted data
            cannot be recovered — and I will store them in a safe place.
          </span>
        </label>
        {startOver && (
          <div className="field">
            <label htmlFor="vault-delete">Type DELETE to confirm</label>
            <input id="vault-delete" type="text" value={typedDelete} onChange={(e) => setTypedDelete(e.target.value)} />
          </div>
        )}
        <button type="submit" className={`btn ${startOver ? 'btn-danger' : 'btn-primary'}`} disabled={busy || !understood}>
          {busy ? 'Encrypting…' : startOver ? 'Erase old data and start over' : 'Encrypt my data'}
        </button>
        {!startOver && !inSettings && (
          <button type="button" className="btn btn-outline btn-sm" onClick={skip} disabled={busy}>
            Not now — keep my data unencrypted
          </button>
        )}
        {onCancel ? (
          <button type="button" className="btn btn-outline btn-sm" onClick={onCancel}>
            Back
          </button>
        ) : (
          <button type="button" className="btn btn-outline btn-sm" onClick={logout}>
            Sign out
          </button>
        )}
      </form>
    </>
  );
}

function UnlockStep() {
  const { user, unlock, recoverWithCode, logout } = useAuth();
  const [mode, setMode] = useState('pass'); // 'pass' | 'recover' | 'startOver'
  const [pass, setPass] = useState('');
  const [code, setCode] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (mode === 'startOver') return <SetupStep startOver onCancel={() => setMode('pass')} />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (mode === 'recover') {
      const problem = checkNewPassphrase(newPass, confirm);
      if (problem) {
        setError(problem);
        return;
      }
    }
    setBusy(true);
    try {
      if (mode === 'pass') await unlock(pass);
      else await recoverWithCode(code, newPass);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h1 id="gate-heading">{mode === 'pass' ? 'Unlock your study data' : 'Use your recovery code'}</h1>
      <p className="muted">
        {mode === 'pass'
          ? `Signed in as ${user.email}. Your data is end-to-end encrypted — enter your passphrase to open it on this device.`
          : 'Enter the recovery code you saved when you set up encryption, then choose a new passphrase.'}
      </p>
      {error && <div className="alert alert-error">{error}</div>}
      <form className="form-grid" onSubmit={handleSubmit}>
        {mode === 'pass' ? (
          <div className="field">
            <label htmlFor="unlock-pass">Passphrase</label>
            <input
              id="unlock-pass"
              type="password"
              autoComplete="current-password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
              autoFocus
            />
          </div>
        ) : (
          <>
            <div className="field">
              <label htmlFor="unlock-code">Recovery code</label>
              <input
                id="unlock-code"
                type="text"
                autoComplete="off"
                spellCheck={false}
                placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="unlock-new">New passphrase</label>
              <input
                id="unlock-new"
                type="password"
                autoComplete="new-password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="unlock-confirm">Type it again</label>
              <input
                id="unlock-confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>
          </>
        )}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Unlocking…' : mode === 'pass' ? 'Unlock' : 'Unlock and set new passphrase'}
        </button>
      </form>
      <div className="card-footer gate-links">
        {mode === 'pass' ? (
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setMode('recover')}>
            Forgot passphrase? Use recovery code
          </button>
        ) : (
          <button type="button" className="btn btn-outline btn-sm" onClick={() => setMode('pass')}>
            Back to passphrase
          </button>
        )}
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setMode('startOver')}>
          Lost both? Start over
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={logout}>
          Sign out
        </button>
      </div>
    </>
  );
}

function ChooseStep() {
  const { acceptEncryption, declineEncryption } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function no() {
    setBusy(true);
    setError('');
    try {
      await declineEncryption();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return <EncryptionChoiceDialog onYes={acceptEncryption} onNo={no} busy={busy} error={error} />;
}

export default function AccountGate() {
  const { gate } = useAuth();
  usePageTitle(
    gate === 'verify'
      ? 'Confirm your email'
      : gate === 'choose'
      ? 'Encryption'
      : gate === 'setup'
      ? 'Protect your data'
      : 'Unlock your data'
  );
  if (gate === 'choose') return <ChooseStep />;
  return (
    <section className="card form-card" aria-labelledby="gate-heading">
      {gate === 'verify' && <VerifyStep />}
      {gate === 'setup' && <SetupStep />}
      {gate === 'unlock' && <UnlockStep />}
    </section>
  );
}
