// src/components/AppendixDrawer.jsx — Slide-Out Page Appendix Sidebar
// Order: 1) Main Concepts & Ideas (key takeaways + one idea per lecture section)
//        2) Syntax & Functions Reference (colorful CodeBlock signatures)
//        3) Sections on This Page (jump links) at the bottom
// Each syntax card shows where it is taught (slide numbers) and an official documentation link.
// Supports Escape key close!

import { useEffect } from 'react';
import CodeBlock from './CodeBlock';
import RichSlideText from './RichSlideText';

// Short, readable name for a documentation link, taken from its web address.
const DOC_SITES = {
  'developer.mozilla.org': 'MDN',
  'react.dev': 'react.dev',
  'legacy.reactjs.org': 'React docs',
  'reactrouter.com': 'React Router v6',
  'expressjs.com': 'Express 4.x',
  'mongoosejs.com': 'Mongoose',
  'nodejs.org': 'Node.js',
  'docs.npmjs.com': 'npm Docs',
  'www.npmjs.com': 'npm',
  'vite.dev': 'Vite',
  'github.com': 'GitHub',
  'cheatsheetseries.owasp.org': 'OWASP',
};

function docLabel(url) {
  try {
    const host = new URL(url).host;
    return DOC_SITES[host] || host.replace(/^www\./, '');
  } catch {
    return 'Docs';
  }
}

// "10–11" → "Slides 10–11", "10" → "Slide 10" (plural when it is a range or a list)
function slideLabel(slide) {
  return /[–,-]/.test(slide) ? `Slides ${slide}` : `Slide ${slide}`;
}

export default function AppendixDrawer({
  isOpen,
  onClose,
  pageTitle,
  mainIdeas = [],
  sectionIdeas = [],
  syntaxItems = [],
  sectionLinks = [],
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="appendix-backdrop" onClick={onClose} role="presentation">
      <aside
        className="appendix-drawer"
        aria-label="Page Appendix: Syntax and Main Ideas"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="appendix-header"
          style={{ background: 'var(--mod-banner, #1d4ed8)', color: '#ffffff' }}
        >
          <div>
            <span
              className="badge"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff' }}
            >
              📖 Page Appendix
            </span>
            <h2 style={{ margin: '0.35rem 0 0', fontSize: '1.1rem', color: '#ffffff' }}>
              {pageTitle}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-sm appendix-close-btn"
            onClick={onClose}
            aria-label="Close appendix sidebar"
            title="Close"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="appendix-body">
          {(mainIdeas.length > 0 || sectionIdeas.length > 0) && (
            <section className="appendix-section">
              <h3>Main Concepts &amp; Ideas Summarized</h3>

              {mainIdeas.length > 0 && (
                <>
                  {sectionIdeas.length > 0 && <h4 className="appendix-subheading">Key Takeaways</h4>}
                  <ul className="slide-bullets">
                    {mainIdeas.map((idea, idx) => (
                      <li key={idx}>
                        <RichSlideText text={idea} isBullet />
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {sectionIdeas.length > 0 && (
                <>
                  <h4 className="appendix-subheading">Section by Section</h4>
                  <ol className="appendix-concepts">
                    {sectionIdeas.map((idea, idx) => (
                      <li key={idx}>
                        <RichSlideText text={idea} isBullet />
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </section>
          )}

          {syntaxItems.length > 0 && (
            <section className="appendix-section">
              <h3>Syntax &amp; Functions Reference</h3>
              <div className="appendix-syntax-list">
                {syntaxItems.map((item, idx) => (
                  <div key={idx} className="appendix-syntax-card">
                    <CodeBlock code={item.syntax} compact />
                    <p className="muted" style={{ fontSize: '0.84rem', marginTop: '0.4rem' }}>
                      <RichSlideText text={item.desc} isBullet />
                    </p>
                    {(item.slide || item.ref) && (
                      <div className="appendix-ref-row">
                        {item.slide && (
                          <span className="appendix-slide-ref">
                            📑 {item.lecture ? `${item.lecture} · ` : ''}
                            {slideLabel(item.slide)}
                          </span>
                        )}
                        {item.ref && (
                          <a
                            className="appendix-doc-link"
                            href={item.ref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {docLabel(item.ref)} ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
          {sectionLinks.length > 0 && (
            <section className="appendix-section">
              <h3>Sections on This Page</h3>
              <ul className="bullet-list">
                {sectionLinks.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`} onClick={onClose}>
                      {sec.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </aside>
    </div>
  );
}
