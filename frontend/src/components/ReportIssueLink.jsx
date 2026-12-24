// src/components/ReportIssueLink.jsx — "Report an issue": opens the visitor's email app with a message
// to the site's contact address that already says which page and section it is about.
// `look`: "hang" (under the notepad beside a slide section), "button" (envelope with words, in a lab)
// or "icon" (small envelope beside an exam question's number; `question` quotes it in the email).

import { CONTACT_EMAIL } from '../config';

const LOOKS = { hang: 'note-hang-report', button: 'add-note-btn report-issue-btn', icon: 'report-issue-icon' };

export default function ReportIssueLink({ path, anchor, title, label, question, look = 'hang' }) {
  const subject = `WebCourse Companion issue: ${title}`.slice(0, 200);
  const body = [
    'What is wrong?',
    '',
    '',
    '',
    `Section: ${title}`,
    `Location: ${label}`,
    ...(question ? [`Question: ${question.length > 300 ? `${question.slice(0, 300)}...` : question}`] : []),
    `Link: ${window.location.origin}${path}${anchor ? `#${anchor}` : ''}`,
  ].join('\r\n');
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <a
      className={LOOKS[look]}
      href={href}
      aria-label={`Report an issue: ${title}`}
      data-tip={look === 'button' ? undefined : 'Report an issue'}
      data-caption={look === 'hang' ? 'Report' : undefined}
    >
      {/* An envelope with a red alert seal, drawn to match the notepad above it */}
      <svg viewBox="0 0 48 40" aria-hidden="true" focusable="false">
        <rect x="3" y="7" width="37" height="27" rx="4" fill="#fffaea" stroke="#c9b98a" strokeWidth=".9" />
        <path d="M4.5 32.5 L17 20.5 M38.5 32.5 L26 20.5" stroke="#d9cda6" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 9.5 L19.4 22 a3.4 3.4 0 0 0 4.2 0 L39 9.5" fill="#f3e8c6" stroke="#b99a45" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="38" cy="10" r="8.6" fill="#c62828" stroke="#fffaea" strokeWidth="1.6" />
        <path d="M38 5.6 v5.2" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="38" cy="14.2" r="1.4" fill="#fff" />
      </svg>
      {look === 'button' && 'Report an issue'}
    </a>
  );
}
