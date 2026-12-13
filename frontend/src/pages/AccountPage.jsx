// src/pages/AccountPage.jsx — Account settings: your details, end-to-end encryption, and
// deleting your account.
// Encryption is optional. From here a student can turn it on (choose a passphrase + save a recovery
// code), change the passphrase, make a new recovery code, or turn encryption off again.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MIN_PASSPHRASE_LENGTH } from '../lib/cryptoVault';
import { RecoveryCodeCard, SetupStep } from '../components/AccountGate';
import { NoKeyRecoveryWarning } from '../components/EncryptionNotices';
import { usePageTitle } from '../utils/usePageTitle';
import { SHOW_PRIVACY_PAGE } from '../config';

function PassphraseField({ id, label, value, onChange, autoComplete = 'current-password' }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="password"
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}

// Encryption is ON: change passphrase / new recovery code / turn off
function EncryptionOn() {
  const { changePassphrase, newRecoveryCode, turnOffEncryption } = useAuth();
  const [mode, setMode] = useState(null); // null | 'change' | 'recovery' | 'off'
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState('');

  function open(nextMode) {
    setMode(nextMode);
    setCurrent('');
    setNext('');
    setConfirm('');
    setError('');
    setNotice('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (mode === 'change') {
      if (next.length < MIN_PASSPHRASE_LENGTH) return setError(`Use at least ${MIN_PASSPHRASE_LENGTH} characters.`);
      if (next !== confirm) return setError('The two new passphrases do not match.');
    }
    setBusy(true);
    try {
      if (mode === 'change') {
        await changePassphrase(current, next);
        open(null);
        setNotice('Your passphrase was changed. Your recovery code still works. Store the new passphrase in a safe place.');
      } else if (mode === 'recovery') {
        const fresh = await newRecoveryCode(current);
        open(null);
        setCode(fresh);
      } else {
        await turnOffEncryption(current); // the page switches to "encryption off" when this finishes
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (code) return <RecoveryCodeCard code={code} onDone={() => setCode('')} doneLabel="Done" />;

  return (
    <>
      <p style={{ margin: 0 }}>
        <span className="badge badge-success">On ✓</span> Your name, student ID, notes, exam attempts, progress and lab
        code are encrypted on your device. Only your passphrase can unlock them.
      </p>
      <NoKeyRecoveryWarning compact />
      {notice && <div className="alert alert-success">{notice}</div>}

      {!mode ? (
        <div className="toolbar settings-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => open('change')}>
            Change passphrase
          </button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => open('recovery')}>
            Make a new recovery code
          </button>
          <button type="button" className="btn btn-outline btn-sm btn-danger-outline" onClick={() => open('off')}>
            Turn off encryption
          </button>
        </div>
      ) : (
        <form className="form-grid settings-form" onSubmit={handleSubmit}>
          {mode === 'recovery' && (
            <p className="muted" style={{ margin: 0 }}>
              Your old recovery code will stop working. Store the new one in a safe place.
            </p>
          )}
          {mode === 'off' && (
            <div className="alert alert-warning">
              Turning encryption off decrypts all your data and saves it in normal form. It stays private to your
              account, but the site owner could technically see it in the database. You can turn encryption on again
              later.
            </div>
          )}
          {error && <div className="alert alert-error">{error}</div>}
          <PassphraseField id="set-current" label="Current passphrase" value={current} onChange={setCurrent} />
          {mode === 'change' && (
            <>
              <PassphraseField
                id="set-new"
                label="New passphrase"
                value={next}
                onChange={setNext}
                autoComplete="new-password"
              />
              <PassphraseField
                id="set-confirm"
                label="Type the new one again"
                value={confirm}
                onChange={setConfirm}
                autoComplete="new-password"
              />
            </>
          )}
          <div className="toolbar settings-actions">
            <button type="submit" className={`btn btn-sm ${mode === 'off' ? 'btn-danger' : 'btn-primary'}`} disabled={busy}>
              {busy
                ? 'Working…'
                : mode === 'change'
                ? 'Change passphrase'
                : mode === 'recovery'
                ? 'Make new code'
                : 'Decrypt my data and turn encryption off'}
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => open(null)} disabled={busy}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </>
  );
}

// Encryption is OFF: explain, and offer to turn it on
function EncryptionOff() {
  const [setup, setSetup] = useState(false);
  const [done, setDone] = useState(false);

  if (setup) {
    return <SetupStep inSettings onCancel={() => setSetup(false)} onDone={() => setDone(true)} />;
  }
  return (
    <>
      <p style={{ margin: 0 }}>
        <span className="badge">Off</span> Your data is private to your account (other students can&rsquo;t see it), but
        it is stored in normal form, so the site owner could technically see it in the database.
      </p>
      {done && <div className="alert alert-success">Encryption is on.</div>}
      <p style={{ margin: 0 }}>
        Turn on <strong>end-to-end encryption</strong> to lock your name, student ID, notes, progress, exam results and lab
        code with a passphrase only you know. {SHOW_PRIVACY_PAGE && <Link to="/privacy">How this works</Link>}
      </p>
      <NoKeyRecoveryWarning compact />
      <div>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setSetup(true)}>
          Turn on encryption
        </button>
      </div>
    </>
  );
}

// Delete my account: confirm with your password (or Google) and by typing DELETE
function DeleteAccount() {
  const { deleteAccount, usesPassword } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [typed, setTyped] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (typed !== 'DELETE') {
      setError('Type DELETE in capital letters to confirm.');
      return;
    }
    setBusy(true);
    try {
      await deleteAccount({ password });
      navigate('/login', {
        replace: true,
        state: { notice: 'Your account and all of its data were permanently deleted.' },
      });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <div>
        <button type="button" className="btn btn-outline btn-sm btn-danger-outline" onClick={() => setOpen(true)}>
          Delete my account…
        </button>
      </div>
    );
  }

  return (
    <form className="form-grid settings-form" onSubmit={handleSubmit}>
      <div className="alert alert-error">
        <strong>This permanently deletes your account and cannot be undone.</strong> Your name, student ID, notes, exam
        history, progress, lab checklists, past-paper scores and lab code are erased, and you can no longer sign in
        with this account.
      </div>
      <p className="muted" style={{ margin: 0 }}>
        Question reports you sent are not linked to your account, so they stay until an admin deletes them.
      </p>
      {error && <div className="alert alert-error">{error}</div>}
      {usesPassword ? (
        <PassphraseField id="del-password" label="Your login password" value={password} onChange={setPassword} />
      ) : (
        <p style={{ margin: 0 }}>You will be asked to confirm with your Google account.</p>
      )}
      <div className="field">
        <label htmlFor="del-confirm">Type DELETE to confirm</label>
        <input id="del-confirm" type="text" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />
      </div>
      <div className="toolbar settings-actions">
        <button type="submit" className="btn btn-danger btn-sm" disabled={busy || typed !== 'DELETE'}>
          {busy ? 'Deleting…' : 'Delete my account permanently'}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen(false)} disabled={busy}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function AccountPage() {
  usePageTitle('Account settings');
  const { user, isAdmin, encrypted } = useAuth();

  return (
    <div className="section-stack">
      <section className="hero">
        <h1>Account settings</h1>
        <p>Your details and how your data is protected.</p>
      </section>

      <section className="card section-stack" aria-labelledby="details-heading">
        <h2 id="details-heading" className="settings-h2">
          Your details
        </h2>
        <dl className="settings-details">
          <dt>Name</dt>
          <dd>{user.name}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Student ID</dt>
          <dd>{user.studentId || '—'}</dd>
          <dt>Account type</dt>
          <dd>{isAdmin ? 'Admin' : 'Student'}</dd>
        </dl>
      </section>

      <section className="card section-stack" aria-labelledby="encryption-heading">
        <h2 id="encryption-heading" className="settings-h2">
          🔒 End-to-end encryption
        </h2>
        {isAdmin ? (
          <p className="muted" style={{ margin: 0 }}>
            Admin accounts have no study data to encrypt.
          </p>
        ) : encrypted ? (
          <EncryptionOn />
        ) : (
          <EncryptionOff />
        )}
      </section>

      <section className="card section-stack danger-zone" aria-labelledby="delete-heading">
        <h2 id="delete-heading" className="settings-h2">
          Delete account
        </h2>
        {isAdmin ? (
          <p className="muted" style={{ margin: 0 }}>
            Admin accounts are removed in the Firebase console, so the site never loses its last admin by accident.
          </p>
        ) : (
          <>
            <p style={{ margin: 0 }}>Permanently delete your account and everything saved with it.</p>
            <DeleteAccount />
          </>
        )}
      </section>
    </div>
  );
}
