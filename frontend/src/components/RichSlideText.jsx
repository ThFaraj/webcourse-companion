// src/components/RichSlideText.jsx — Formats Explanations Like Beamer Slides
// Automatically highlights:
// - **bold** key terms & lead-in definitions ("Progressive enhancement:")
// - *italic* slide nuances, quoted terms, and parenthetical clarifications
// - Inline `code`, <HTML tags>, functions(), CSS properties, and operators in monospace pills!
// Bold, italic, quoted and parenthetical spans are formatted recursively, so `code` inside them renders
// as code. A * next to / (CSS/JSX comments like /* ... */) is never treated as italics.

const INLINE_TOKEN_REGEX =
  /(\*\*(?:`[^`\n]*`|[^*`\n])+?\*\*)|((?<![/*\w])\*(?![\s*/])(?:`[^`\n]*`|[^*`\n])+?(?<![\s/])\*(?![/*\w]))|(`[^`\n]+`)|(<!DOCTYPE\s+html>|<\/?[A-Za-z][A-Za-z0-9-]*(?:\s+[^>\n]{0,45})?>)|(\b(?:[A-Za-z_$][\w$.]*\([^()\n]{0,30}\)|(?:req|res|err|e|document|window|console|localStorage|JSON|Math|Object|Array|Number|Promise|mongoose|bcrypt|jwt|process\.env)\.[A-Za-z_$][\w$.]*|[a-z-]+:\s*(?:border-box|flex|grid|sticky|relative|absolute|fixed|static|column|row|center|space-between|none|auto)\b|--[a-z0-9-]+|@media\b|::?[a-z-]+(?:\([^)\n]+\))?|\b\d{3}\s+(?:OK|Created|Bad Request|Unauthorized|Forbidden|Not Found)\b|===\b|!==|\?\.)|\blocal-db\.json\b|\.env(?:\.example)?\b)|(\b(?:NEVER|ALWAYS|MUST|ONLY|NOT)\b)|("[^"\n]{2,42}")|(\([^()\n]{4,68}\))/g;

function renderTokens(text, keyPrefix = 't') {
  const nodes = [];
  let last = 0;

  for (const match of String(text || '').matchAll(INLINE_TOKEN_REGEX)) {
    const idx = match.index;
    if (idx > last) {
      nodes.push(text.slice(last, idx));
    }

    const [full, mdBold, mdItalic, mdCode, htmlTag, codeToken, capsWord, quoted, paren] = match;
    const k = `${keyPrefix}-${idx}`;

    if (mdBold) {
      nodes.push(<strong key={k}>{renderTokens(mdBold.slice(2, -2), k)}</strong>);
    } else if (mdItalic) {
      nodes.push(<em key={k} className="slide-em">{renderTokens(mdItalic.slice(1, -1), k)}</em>);
    } else if (mdCode) {
      nodes.push(<code key={k} className="inline-code">{mdCode.slice(1, -1)}</code>);
    } else if (htmlTag || codeToken) {
      nodes.push(<code key={k} className="inline-code">{full}</code>);
    } else if (capsWord) {
      nodes.push(<strong key={k} className="slide-strong-cap">{full}</strong>);
    } else if (quoted) {
      nodes.push(
        <em key={k} className="slide-em">
          "{renderTokens(full.slice(1, -1), k)}"
        </em>
      );
    } else if (paren) {
      nodes.push(
        <em key={k} className="slide-paren">
          ({renderTokens(full.slice(1, -1), k)})
        </em>
      );
    }

    last = idx + full.length;
  }

  if (last < String(text || '').length) {
    nodes.push(String(text || '').slice(last));
  }

  return nodes;
}

// Formats a paragraph or bullet with automatic bold lead-in before ":" or "—"
export default function RichSlideText({ text, isBullet = false }) {
  const str = String(text || '');

  // Highlight "Lead-in concept: explanation..." just like slide bullets
  const leadMatch = str.match(/^([^:<\n]{2,44}:)\s+([\s\S]+)$/);
  // Skip the lead-in style when the colon sits inside `code` or **bold** (e.g. `position: fixed`),
  // otherwise the code span would be split in half and its backticks shown literally.
  const leadIsPlain = leadMatch && !/[`*]/.test(leadMatch[1]);
  if (leadIsPlain) {
    const [, lead, rest] = leadMatch;
    return (
      <>
        <strong className="slide-lead">{renderTokens(lead, 'lead')}</strong>{' '}
        {renderTokens(rest, 'rest')}
      </>
    );
  }

  // Also bold the opening subject of a paragraph before " is " / " are " when concise
  if (!isBullet) {
    const defMatch = str.match(/^((?:The\s+)?[A-Z][A-Za-z0-9\s/()-]{1,34}?)\s+(is|are|defines|separates|powers|runs|connects)\s+([\s\S]+)$/);
    if (defMatch) {
      const [, subject, verb, tail] = defMatch;
      return (
        <>
          <strong>{subject}</strong> <em>{verb}</em> {renderTokens(tail, 'tail')}
        </>
      );
    }
  }

  return <>{renderTokens(str, 'body')}</>;
}

// Plain-text spots (quiz questions & options, headings, table headers) only need `code` pills.
// Splitting on backticks keeps everything else exactly as written, including * and <tags>.
export function InlineCode({ text }) {
  const parts = String(text ?? '').split(/(`[^`\n]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^`[^`\n]+`$/.test(part) ? (
          <code key={i} className="inline-code">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        )
      )}
    </>
  );
}
