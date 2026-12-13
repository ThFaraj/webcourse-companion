// src/pages/LabsPage.jsx — The "Labs" tab of every module (/modules/:slug/labs and /modules/:slug/labs/:labId).
//
// Top: a fixed (non-moving) strip with every lab of the module and the syntax Appendix button.
// Below: the full lab workspace — story on the left, code in the middle, live preview on the right.

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import LabWorkspace from '../components/lab/LabWorkspace';
import AppendixDrawer from '../components/AppendixDrawer';
import { sectionConcepts } from '../utils/appendix';
import { normalizeLab } from '../lab/labModel';
import { usePageTitle } from '../utils/usePageTitle';

export default function LabsPage() {
  const { labId } = useParams();
  const { moduleData, completedLabIds, onToggleLab } = useOutletContext();
  const [appendixOpen, setAppendixOpen] = useState(false);
  const stripRef = useRef(null);

  const labs = moduleData.labs || [];
  const currentIndex = labId ? labs.findIndex((item) => item.id === labId) : 0;
  const rawLab = labs[currentIndex];
  const lab = useMemo(() => (rawLab ? normalizeLab(rawLab) : null), [rawLab]);
  usePageTitle(lab ? `${lab.number}: ${lab.title}` : `Labs · ${moduleData.shortLabel || moduleData.title}`);

  // Opening a lab scrolls the workspace into view (below the sticky site navbar)
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const header = document.querySelector('.site-header');
    const offset = (header ? header.getBoundingClientRect().height : 64) + 8;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    // keep the active lab visible in the horizontally scrolling strip
    const list = el.querySelector('.lab-strip-list');
    const active = el.querySelector('.lab-strip-item.is-active');
    if (list && active) list.scrollLeft = active.offsetLeft - list.offsetLeft - 8;
  }, [lab?.id]);

  if (!lab) {
    return (
      <div className="card">
        <p className="muted">That lab was not found in this module.</p>
        {labs.length > 0 && (
          <Link to={`/modules/${moduleData.slug}/labs/${labs[0].id}`} className="btn btn-primary btn-sm">
            Open Lab 1
          </Link>
        )}
      </div>
    );
  }

  const prevLab = currentIndex > 0 ? labs[currentIndex - 1] : null;
  const nextLab = currentIndex < labs.length - 1 ? labs[currentIndex + 1] : null;
  const linkedLecture =
    moduleData.lectures.find((lec) => lec.id === lab.lectureId) || moduleData.lectures[0];

  return (
    <div className="lab-page">
      {/* Lab picker + Appendix — sits at the top and does not move */}
      <nav ref={stripRef} className="lab-strip" aria-label={`${moduleData.shortLabel} labs`}>
        <div className="lab-strip-list">
          {labs.map((item) => {
            const active = item.id === lab.id;
            const done = completedLabIds.includes(item.id);
            return (
              <Link
                key={item.id}
                to={`/modules/${moduleData.slug}/labs/${item.id}`}
                className={`lab-strip-item${active ? ' is-active' : ''}${done ? ' is-done' : ''}`}
                aria-current={active ? 'page' : undefined}
                title={`${item.number}: ${item.title}`}
              >
                <span className="lab-strip-num">{item.number}</span>
                <span className="lab-strip-title">{item.title}</span>
                {done && <span className="lab-strip-check" aria-label="completed">✓</span>}
              </Link>
            );
          })}
        </div>
        <button type="button" className="lab-strip-appendix" onClick={() => setAppendixOpen(true)}>
          📖 Appendix
        </button>
      </nav>

      <LabWorkspace
        key={lab.id}
        lab={lab}
        moduleData={moduleData}
        isCompleted={completedLabIds.includes(lab.id)}
        onToggleComplete={() => onToggleLab(lab.id)}
        prevLab={prevLab}
        nextLab={nextLab}
      />

      <AppendixDrawer
        isOpen={appendixOpen}
        onClose={() => setAppendixOpen(false)}
        pageTitle={`${lab.number} Syntax (${linkedLecture?.number || moduleData.shortLabel})`}
        mainIdeas={linkedLecture?.summary || []}
        sectionIdeas={sectionConcepts(linkedLecture)}
        syntaxItems={linkedLecture?.appendix || []}
      />
    </div>
  );
}
