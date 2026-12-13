// src/pages/CheatSheetPage.jsx — Slide-Styled Module Cheat Sheet, Exam Traps & Appendix Sidebar

import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import AppendixDrawer from '../components/AppendixDrawer';
import { moduleSyntax } from '../utils/appendix';
import RichSlideText, { InlineCode } from '../components/RichSlideText';
import { lecturesLabelWithSlides } from '../utils/moduleLabels';
import { usePageTitle } from '../utils/usePageTitle';

export default function CheatSheetPage() {
  const { moduleData } = useOutletContext();
  usePageTitle(`Help Sheet · ${moduleData.shortLabel || moduleData.title}`);
  const [appendixOpen, setAppendixOpen] = useState(false);

  const allModuleSyntax = moduleSyntax(moduleData.lectures);
  const allModuleIdeas = moduleData.lectures.map(
    (lec) => `${lec.number} (${lec.title}): ${lec.summary[0]}`
  );

  return (
    <div className="section-stack">
      <section className="slide-card">
        <div className="slide-card-bar">
          <h2>{moduleData.quickTable.title}</h2>
          <button
            type="button"
            className="btn btn-sm"
            style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
            onClick={() => setAppendixOpen(true)}
          >
            📖 Appendix (All {moduleData.shortLabel} Syntax)
          </button>
        </div>

        <div className="slide-card-body">
          <div className="table-wrapper">
            <table className="ref-table">
              <caption>Summary reference across {lecturesLabelWithSlides(moduleData)}</caption>
              <thead>
                <tr>
                  {moduleData.quickTable.columns.map((col) => (
                    <th key={col} scope="col">
                      <InlineCode text={col} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {moduleData.quickTable.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx}>
                        <RichSlideText text={String(cell)} isBullet />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="slide-card" aria-labelledby="traps-heading">
        <div className="slide-card-bar" style={{ background: '#8b0000' }}>
          <h2 id="traps-heading">
            ⚠ Common Exam &amp; Project Traps ({moduleData.shortLabel})
          </h2>
          <span style={{ fontSize: '0.8rem', opacity: 0.9 }}>Watch Out</span>
        </div>

        <div className="slide-card-body">
          {moduleData.examTraps.map((trap, idx) => (
            <div key={idx} className="trap-box">
              <strong>Trap #{idx + 1}:</strong> <RichSlideText text={trap} isBullet />
            </div>
          ))}

          <div className="card-footer">
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Link to={`/modules/${moduleData.slug}`} className="btn btn-outline btn-sm">
                ← Review Lectures
              </Link>
              <Link to={`/modules/${moduleData.slug}/labs`} className="btn btn-outline btn-sm">
                🧪 Practice Labs ({(moduleData.labs || []).length})
              </Link>
            </div>
            <Link
              to={`/modules/${moduleData.slug}/quiz`}
              className="btn btn-sm"
              style={{ background: 'var(--mod-banner)', color: '#ffffff' }}
            >
              Take {moduleData.shortLabel} Module Questions →
            </Link>
          </div>
        </div>
      </section>

      <AppendixDrawer
        isOpen={appendixOpen}
        onClose={() => setAppendixOpen(false)}
        pageTitle={`${moduleData.shortLabel} — Complete Syntax Appendix`}
        mainIdeas={allModuleIdeas}
        syntaxItems={allModuleSyntax}
      />
    </div>
  );
}
