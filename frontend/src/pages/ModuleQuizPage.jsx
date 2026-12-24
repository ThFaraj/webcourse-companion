// src/pages/ModuleQuizPage.jsx — End-of-Module "Module Questions" (20 Questions) + Appendix Reference Button

import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import QuizBox from '../components/QuizBox';
import AppendixDrawer from '../components/AppendixDrawer';
import { moduleSyntax } from '../utils/appendix';
import { usePageTitle } from '../utils/usePageTitle';

export default function ModuleQuizPage() {
  const { moduleData, passedQuizKeys, onQuizPass } = useOutletContext();
  usePageTitle(`Module Questions · ${moduleData.shortLabel || moduleData.title}`);
  const [appendixOpen, setAppendixOpen] = useState(false);

  const quizKey = `mod:${moduleData.slug}`;
  const passed = passedQuizKeys.includes(quizKey);

  const allModuleSyntax = moduleSyntax(moduleData.lectures);
  const allModuleIdeas = moduleData.lectures.map(
    (lec) => `${lec.number}: ${lec.summary[0]}`
  );

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-top">
          <div>
            <h2 style={{ fontSize: '1.35rem' }}>
              {moduleData.shortLabel} Module Questions
            </h2>
            <p className="muted">
              Tests all {moduleData.lectures.length} lectures in {moduleData.title}. Score at
              least 66% to earn the Module Passed badge.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {passed && <span className="badge badge-success">Passed ✓</span>}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setAppendixOpen(true)}
            >
              📖 Appendix Hint Sheet
            </button>
          </div>
        </div>
      </div>

      <QuizBox
        quizKey={quizKey}
        title={`${moduleData.shortLabel} Module Questions (${moduleData.moduleQuiz.length} Questions)`}
        questions={moduleData.moduleQuiz}
        notePath={`/modules/${moduleData.slug}/quiz`}
        noteLabel={`${moduleData.shortLabel} Module Questions`}
        onPass={onQuizPass}
      />

      <div className="toolbar">
        <Link to={`/modules/${moduleData.slug}/cheatsheet`} className="btn btn-outline btn-sm">
          ← Review Help Sheet
        </Link>
        <Link to="/revision" className="btn btn-primary btn-sm">
          Ready for Exams →
        </Link>
      </div>

      <AppendixDrawer
        isOpen={appendixOpen}
        onClose={() => setAppendixOpen(false)}
        pageTitle={`${moduleData.shortLabel} — Syntax & Main Ideas`}
        mainIdeas={allModuleIdeas}
        syntaxItems={allModuleSyntax}
      />
    </div>
  );
}
