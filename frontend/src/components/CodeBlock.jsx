// src/components/CodeBlock.jsx — Slide-Authentic Line-Numbered Colorful Syntax Highlighter
// Matches the LaTeX "listings" slide style:
// - Line numbers on the left
// - Italic green comments, royal-blue keywords/methods, purple/teal strings, highlighted HTML tags!

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|(`(?:\\[\s\S]|[^`])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(<\/?[A-Za-z][A-Za-z0-9-]*|\/>|>)|(\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|async|await|import|from|export|default|new|class|typeof|in|of|true|false|null|undefined|require|module|exports|useState|useEffect|useContext|useParams|useNavigate|useLocation|createContext|Promise|JSON|Math|Object|Array|Map|Number|String|Boolean|console|document|window|req|res|next|app|router|mongoose|bcrypt|jwt)\b)|(\b\d+(?:\.\d+)?\b)/g;

// Exported so other views (e.g. the past exam's fill-in-the-blank code) can colour one line of code
export function highlightLine(line) {
  const parts = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index;
    if (idx > lastIndex) {
      parts.push(line.slice(lastIndex, idx));
    }

    const [full, comment, str, tag, keyword, num] = match;
    if (comment) {
      parts.push(
        <span key={idx} className="tok-comment">
          {full}
        </span>
      );
    } else if (str) {
      parts.push(
        <span key={idx} className="tok-string">
          {full}
        </span>
      );
    } else if (tag) {
      parts.push(
        <span key={idx} className="tok-tag">
          {full}
        </span>
      );
    } else if (keyword) {
      parts.push(
        <span key={idx} className="tok-keyword">
          {full}
        </span>
      );
    } else if (num) {
      parts.push(
        <span key={idx} className="tok-number">
          {full}
        </span>
      );
    }

    lastIndex = idx + full.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : ' ';
}

export default function CodeBlock({ code, compact = false }) {
  const lines = String(code || '').split('\n');

  return (
    <pre className={`code-listing ${compact ? 'code-listing-compact' : ''}`}>
      <code>
        {lines.map((line, idx) => (
          <div key={idx} className="code-line">
            {!compact && <span className="code-ln">{idx + 1}</span>}
            <span className="code-content">{highlightLine(line)}</span>
          </div>
        ))}
      </code>
    </pre>
  );
}
