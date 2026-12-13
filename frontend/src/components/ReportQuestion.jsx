// src/components/ReportQuestion.jsx — "Report this question" link shown next to each explanation.
// Opens a small panel: pick what is wrong, optionally add a comment, send. Admins see reports on
// the Admin page. No account details are attached, so guests can report too.
// (It is a <div>, not a <form>, because it sits inside quiz forms and forms can't be nested.)

import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { apiRequest, REPORT_REASONS } from '../api';

export default function ReportQuestion({ questionId }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('wrong-answer');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function send() {
    setStatus('sending');
    setError('');
    try {
      await apiRequest('/reports', { method: 'POST', body: { questionId, location: pathname, reason, comment } });
      setStatus('sent');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return <p className="report-q-done muted">Thanks — the report was sent.</p>;
  }

  if (!open) {
    return (
      <button type="button" className="report-q-link" onClick={() => setOpen(true)}>
        ⚑ Report this question
      </button>
    );
  }

  const fieldId = `report-${questionId}`;
  return (
    <div className="report-q-panel" role="group" aria-label="Report a problem with this question">
      <label htmlFor={`${fieldId}-reason`}>What is wrong?</label>
      <select id={`${fieldId}-reason`} value={reason} onChange={(e) => setReason(e.target.value)}>
        {Object.entries(REPORT_REASONS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor={`${fieldId}-comment`}>Details (optional)</label>
      <textarea
        id={`${fieldId}-comment`}
        rows={2}
        maxLength={1000}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="e.g. Slide 14 says the answer is B"
      />
      {error && <div className="alert alert-error">{error}</div>}
      <div className="toolbar">
        <button type="button" className="btn btn-primary btn-sm" onClick={send} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send report'}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setOpen(false)}>
          Cancel
        </button>
      </div>
    </div>
  );
}
