// src/components/SolutionsBar.jsx — The "Show all solutions" bar used on every Revision & Exams page.
// While solutions are showing, the answers are locked; "Hide solutions & start over" clears them,
// so a score is only ever saved from an attempt made without looking at the answers.

export default function SolutionsBar({ shown, submitted, onShow, onHide, note }) {
  if (submitted) return null;
  return (
    <div className="solutions-bar">
      {shown ? (
        <>
          <span>
            <strong>Solutions are showing.</strong> Answers are locked{note ? `; ${note}` : ''}.
          </span>
          <button type="button" className="btn btn-sm btn-outline" onClick={onHide}>
            Hide solutions &amp; start over
          </button>
        </>
      ) : (
        <>
          <span className="muted">Want to study the answers first? This reveals every answer with its explanation.</span>
          <button type="button" className="btn btn-sm btn-solutions" onClick={onShow}>
            Show all solutions
          </button>
        </>
      )}
    </div>
  );
}

