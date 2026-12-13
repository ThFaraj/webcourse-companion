// src/pages/PrivacyPage.jsx — Privacy policy: what the site stores, who can read it, and the
// end-to-end encryption that keeps each student's study data readable by them alone.

import { Link } from 'react-router-dom';
import { usePageTitle } from '../utils/usePageTitle';

const UPDATED = '10 December 2026';
const CONTACT = 'thfaraj@outlook.com';

export default function PrivacyPage() {
  usePageTitle('Privacy Policy');

  return (
    <div className="section-stack privacy-page">
      <section className="hero">
        <h1>Privacy Policy</h1>
        <p>
          Last updated {UPDATED}. In short: your study data is private to your account, and you can choose to turn on{' '}
          <strong>end-to-end encryption</strong> so it is locked on your own device before it is saved and only your
          passphrase can unlock it — not the site owner, not Google.
        </p>
      </section>

      <section className="card section-stack">
        <h2>Who runs this site</h2>
        <p>
          WebCourse Companion is a personal project by Thamer Alharbi. It is not an official
          service of any school or university. For any privacy question or request, email{' '}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>
      </section>

      <section className="card section-stack">
        <h2>End-to-end encryption (optional)</h2>
        <p>
          Encryption is <strong>your choice</strong>. We ask when you register (or the first time you sign in), and you
          can turn it on or off at any time in <Link to="/account">Account settings</Link>. If you leave it off, your data
          is stored in normal form: other students can never see it, but the site owner could technically see it in
          the database.
        </p>
        <p>
          If you turn it on, you choose a <strong>passphrase</strong>. Your browser uses it to lock a random
          256-bit encryption key (AES-GCM, with the passphrase stretched by PBKDF2-SHA256 over 600,000 rounds). Every
          time you save something, your browser encrypts it with that key <em>before</em> it leaves your device. Our
          database only ever receives the encrypted result.
        </p>
        <p>With encryption on, this is encrypted so that only you can read it:</p>
        <ul className="bullet-list">
          <li>your name and student ID</li>
          <li>your study notes</li>
          <li>your exam attempts and scores, and your best scores on past papers</li>
          <li>your progress: lectures studied, labs completed, quizzes passed and lab checklists</li>
          <li>the code you write in the labs</li>
        </ul>
        <p>
          Your passphrase and your recovery code <strong>never leave your device</strong>. We don&rsquo;t receive them,
          so we can&rsquo;t read your data, hand it to anyone, or reset your passphrase.
        </p>
        <div className="alert alert-error">
          <strong>Your encryption key cannot be recovered.</strong> If you lose both your passphrase <em>and</em> your
          recovery code, nobody can recover your key or your data — not even us. You can then only start over with an
          empty account. <strong>Store your passphrase and recovery code in a safe place</strong>, such as a password
          manager or a paper copy kept somewhere secure.
        </div>
        <p>To be clear about what end-to-end encryption does <strong>not</strong> hide:</p>
        <ul className="bullet-list">
          <li>
            Your <strong>email address</strong> and sign-in details (see below) — needed to sign you in.
          </li>
          <li>
            That your account exists, its role (student or admin), when it was created, and roughly{' '}
            <strong>how many</strong> notes, exam attempts and saved labs you have, how large they are and when they were
            last saved. Their contents stay encrypted.
          </li>
          <li>
            Data on your own device: once unlocked, your browser keeps the key and a working copy of your progress and lab
            code so pages load instantly. <strong>Signing out deletes them</strong> from that browser, so always sign
            out on shared computers.
          </li>
        </ul>
      </section>

      <section className="card section-stack">
        <h2>What we store and why</h2>
        <div className="table-wrapper">
          <table className="ref-table">
            <thead>
              <tr>
                <th>What</th>
                <th>Why</th>
                <th>Who can read it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Email address, sign-in method, account creation and last sign-in time</td>
                <td>To sign you in, verify your email and reset your password</td>
                <td>The site owner and Google (Firebase Authentication)</td>
              </tr>
              <tr>
                <td>
                  If you use <strong>Continue with Google</strong>: the name and profile picture link on your Google
                  account
                </td>
                <td>Google shares these with Firebase Authentication when you sign in with Google</td>
                <td>The site owner and Google</td>
              </tr>
              <tr>
                <td>Your name, student ID, notes, exam attempts, progress and lab code</td>
                <td>To keep your studies in sync across your devices</td>
                <td>
                  Encryption on: <strong>only you</strong>. Encryption off: you, and the site owner through the database
                  console — never other students
                </td>
              </tr>
              <tr>
                <td>&ldquo;Report this question&rdquo; messages: the question, the page, the reason and your comment</td>
                <td>To fix wrong or unclear questions</td>
                <td>Site admins. Not linked to your account, so don&rsquo;t put personal details in the comment.</td>
              </tr>
              <tr>
                <td>Error reports: the error message, technical details, the page address, your browser and system type</td>
                <td>To find and fix crashes</td>
                <td>Site admins. Not linked to your account</td>
              </tr>
              <tr>
                <td>Visit counts: how many times each kind of page (e.g. &ldquo;lab&rdquo;) was opened each day</td>
                <td>To see which parts of the site are used</td>
                <td>Site admins. Only totals — no cookies, no IDs, nothing that identifies you</td>
              </tr>
              <tr>
                <td>Your light/dark theme choice, and (as a guest) your progress and lab code</td>
                <td>To remember your settings and work</td>
                <td>Kept only in your own browser</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          We don&rsquo;t show ads, don&rsquo;t sell or share your data, and don&rsquo;t use third-party trackers or
          advertising cookies. To block automated abuse the site may use Google reCAPTCHA (Firebase App Check), which
          Google runs under its own{' '}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            privacy policy
          </a>
          .
        </p>
      </section>

      <section className="card section-stack">
        <h2>Where it is stored</h2>
        <p>
          Everything is hosted on Google Firebase (Firebase Hosting, Authentication and Cloud Firestore), which acts as a
          service provider. Google&rsquo;s servers may be outside Saudi Arabia. If you turned on encryption, your study
          data is encrypted before it leaves your device, so the copy on those servers can&rsquo;t be read by Google or by
          us. All traffic uses HTTPS,
          and the database&rsquo;s security rules only let each account reach its own data.
        </p>
      </section>

      <section className="card section-stack">
        <h2>How long we keep it</h2>
        <ul className="bullet-list">
          <li>Your account and study data: until you delete your account in Account settings, or ask us to.</li>
          <li>Question reports and error reports: deleted once they have been dealt with.</li>
          <li>Visit counts: kept as daily totals.</li>
        </ul>
      </section>

      <section className="card section-stack">
        <h2>Your rights</h2>
        <p>
          Under Saudi Arabia&rsquo;s Personal Data Protection Law (PDPL) you can ask to see, correct or delete your
          personal data, and you can withdraw your consent at any time. Your study data is always available to
          you in <Link to="/notes">My Notes</Link> and <Link to="/progress">My Progress</Link>. You can{' '}
          <strong>delete your account and everything stored with it at any time</strong> with the{' '}
          <strong>Delete my account</strong> button in <Link to="/account">Account settings</Link>; it is erased
          straight away. If you can&rsquo;t
          sign in any more, email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> from the address you signed up with and we
          will delete it within 30 days.
        </p>
      </section>

      <section className="card section-stack">
        <h2>Changes to this policy</h2>
        <p>
          If this policy changes, the new version will be posted here with a new date. Big changes will also be shown on
          the site.
        </p>
      </section>
    </div>
  );
}
