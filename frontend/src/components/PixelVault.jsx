// src/components/PixelVault.jsx — A small pixel-art riddle game (the exam-vault Easter egg)
//
// The player walks around a stone hall drawn on a <canvas>. Every object can be inspected:
// lanterns (light them to read their letter and number), a statue, a book, a clock, water and
// a sealed door. The door asks for a word; the right word opens the exam vault.
// The solution is kept in the private backend/data/curriculum/pastExams/vault-answer.txt (not in Git, never shipped).
//
// How it is built (plain React + Canvas, no game library):
//   - MAP is a grid of characters; each character is one 16×16 tile (wall, floor, object…).
//   - The player's position and the lit lanterns live in React state.
//   - A requestAnimationFrame loop redraws the canvas about 60 times a second (for the flicker).
//   - Arrow keys / WASD move, E / Space / Enter inspect; on phones the on-screen buttons do the same.

import { useCallback, useEffect, useRef, useState } from 'react';

const T = 16; // tile size in pixels

// # wall · . floor · D door · B book · K clock · S statue · W water · L lantern · P player start
const MAP = [
  '#######D#######',
  '#B....#.#....K#',
  '#..L..#.#..L..#',
  '#.....#.#.....#',
  '#.L.........L.#',
  '#......S......#',
  '#......P......#',
  '#..L.......WW.#',
  '#..........WL.#',
  '#.L...........#',
  '###############',
];
const COLS = MAP[0].length;
const ROWS = MAP.length;

// Each lantern's carved numeral and the letter seen in its flame, keyed by "x,y"
const LANTERNS = {
  '3,2': { numeral: 'VI', letter: 'L' },
  '11,2': { numeral: 'III', letter: 'O' },
  '2,4': { numeral: 'IV', letter: 'E' },
  '12,4': { numeral: 'I', letter: 'C' },
  '3,7': { numeral: 'VII', letter: 'R' },
  '12,8': { numeral: 'II', letter: 'X' },
  '2,9': { numeral: 'V', letter: 'A' },
};

const TEXT = {
  S: [
    'A stone guard stands in the middle of the hall. Its plaque reads:',
    '“Seven flames were set in this hall. Light them all. The clock remembers their order. The book remembers which one lies.”',
  ],
  B: [
    'A dusty book lies open on a single page:',
    '“…and the flame that drinks from the water speaks only lies. Leave its letter out.”',
  ],
  K: [
    'The clock has no hands. Around its face, numerals are carved in a strange order:',
    'III · VII · V · II · I · VI · IV',
  ],
  W: ['Still, dark water. Something flickers at its edge.'],
  D: ['A sealed door with no keyhole. Carved above it:', '“Speak the word the honest flames spell.”'],
};

const DIRS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
};
const KEY_DIRS = {
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
};

const tileAt = (x, y) => (MAP[y] && MAP[y][x]) || '#';
const isWalkable = (x, y) => ['.', 'P'].includes(tileAt(x, y));

function findStart() {
  for (let y = 0; y < ROWS; y++) {
    const x = MAP[y].indexOf('P');
    if (x !== -1) return { x, y };
  }
  return { x: 1, y: 1 };
}

// ---------- drawing helpers (every shape is made of plain rectangles = pixel art) ----------
function px(ctx, color, x, y, w = 1, h = 1) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawFloor(ctx, x, y) {
  const ox = x * T;
  const oy = y * T;
  px(ctx, (x + y) % 2 ? '#26232b' : '#2b2731', ox, oy, T, T);
  px(ctx, '#1f1c24', ox, oy + 15, T, 1);
  px(ctx, '#1f1c24', ox + 15, oy, 1, T);
}

function drawWall(ctx, x, y) {
  const ox = x * T;
  const oy = y * T;
  px(ctx, '#4a4452', ox, oy, T, T);
  px(ctx, '#3a3541', ox, oy + 7, T, 1);
  px(ctx, '#3a3541', ox, oy + 15, T, 1);
  px(ctx, '#3a3541', ox + 7, oy, 1, 7);
  px(ctx, '#3a3541', ox + 3, oy + 8, 1, 7);
  px(ctx, '#3a3541', ox + 12, oy + 8, 1, 7);
  px(ctx, '#5a5363', ox, oy, T, 1);
}

function drawObject(ctx, ch, x, y, t, lit) {
  const ox = x * T;
  const oy = y * T;
  if (ch === 'D') {
    px(ctx, '#4a4452', ox, oy, T, T);
    px(ctx, '#6b4423', ox + 2, oy + 2, 12, 14);
    px(ctx, '#7d522b', ox + 3, oy + 3, 4, 13);
    px(ctx, '#7d522b', ox + 9, oy + 3, 4, 13);
    px(ctx, '#d4af37', ox + 7, oy + 8, 2, 2);
  } else if (ch === 'B') {
    px(ctx, '#5a3a1e', ox + 1, oy + 1, 14, 14);
    ['#a33', '#36a', '#3a6', '#cc4', '#a3a'].forEach((c, i) => px(ctx, c, ox + 2 + i * 2.4, oy + 2, 2, 5));
    ['#3a6', '#cc4', '#a33', '#36a'].forEach((c, i) => px(ctx, c, ox + 2 + i * 3, oy + 9, 2, 5));
  } else if (ch === 'K') {
    px(ctx, '#7a5a0c', ox + 2, oy + 1, 12, 14);
    px(ctx, '#f6e7a6', ox + 4, oy + 3, 8, 8);
    px(ctx, '#7a5a0c', ox + 7, oy + 6, 2, 2);
    px(ctx, '#5a420a', ox + 6, oy + 12, 4, 2);
  } else if (ch === 'S') {
    px(ctx, '#8a8794', ox + 5, oy + 1, 6, 5);
    px(ctx, '#77748a', ox + 4, oy + 6, 8, 7);
    px(ctx, '#5d5a6b', ox + 3, oy + 13, 10, 3);
  } else if (ch === 'W') {
    px(ctx, '#123a5a', ox, oy, T, T);
    const s = Math.floor(t / 300) % 4;
    px(ctx, '#2e6d99', ox + 2 + s, oy + 4, 5, 1);
    px(ctx, '#2e6d99', ox + 8 - s, oy + 10, 5, 1);
  } else if (ch === 'L') {
    px(ctx, '#3b3b42', ox + 6, oy + 9, 4, 6);
    px(ctx, '#55555e', ox + 4, oy + 14, 8, 2);
    px(ctx, '#55555e', ox + 5, oy + 3, 6, 6);
    if (lit) {
      const f = Math.floor(t / 120) % 3;
      px(ctx, '#ff8c1a', ox + 6, oy + 4, 4, 4);
      px(ctx, '#ffd24d', ox + 7, oy + 4 + (f === 1 ? 1 : 0), 2, 3);
      ctx.globalAlpha = 0.12 + f * 0.03;
      px(ctx, '#ffcc55', ox - 6, oy - 6, T + 12, T + 12);
      ctx.globalAlpha = 1;
    } else {
      px(ctx, '#2a2a30', ox + 6, oy + 4, 4, 4);
    }
  }
}

function drawPlayer(ctx, p, dir) {
  const ox = p.x * T;
  const oy = p.y * T;
  px(ctx, '#000', ox + 4, oy + 14, 8, 2); // shadow
  px(ctx, '#2b5fab', ox + 4, oy + 7, 8, 6); // body
  px(ctx, '#1d1d24', ox + 5, oy + 13, 2, 2); // legs
  px(ctx, '#1d1d24', ox + 9, oy + 13, 2, 2);
  px(ctx, '#e0b48a', ox + 5, oy + 2, 6, 5); // head
  px(ctx, '#3b2416', ox + 5, oy + 1, 6, 2); // hair
  if (dir === 'down') {
    px(ctx, '#111', ox + 6, oy + 4, 1, 1);
    px(ctx, '#111', ox + 9, oy + 4, 1, 1);
  } else if (dir === 'left') {
    px(ctx, '#111', ox + 5, oy + 4, 1, 1);
  } else if (dir === 'right') {
    px(ctx, '#111', ox + 10, oy + 4, 1, 1);
  } else {
    px(ctx, '#3b2416', ox + 5, oy + 2, 6, 3);
  }
  px(ctx, '#d4af37', ox + 4, oy + 7, 8, 1); // gold collar
}

export default function PixelVault({ onSubmitWord }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const [player, setPlayer] = useState(findStart);
  const [dir, setDir] = useState('up');
  const [lit, setLit] = useState({}); // { "x,y": true }
  const [dialog, setDialog] = useState([
    'You wake up in a cold stone hall. A sealed door waits at the top.',
    'Walk with the arrow keys (or WASD). Face something and press E to look at it.',
  ]);
  const [asking, setAsking] = useState(false); // the door's "speak the word" box
  const [word, setWord] = useState('');
  const [doorMsg, setDoorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  // Keep the latest values in a ref so the drawing loop always sees them
  const view = useRef({ player, dir, lit });
  view.current = { player, dir, lit };

  // ---------- drawing loop ----------
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    let frame;
    const draw = (t) => {
      const { player: p, dir: d, lit: l } = view.current;
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const ch = tileAt(x, y);
          if (ch === '#') drawWall(ctx, x, y);
          else {
            if (ch !== 'D' && ch !== 'W') drawFloor(ctx, x, y);
            if (ch !== '.' && ch !== 'P') drawObject(ctx, ch, x, y, t, l[`${x},${y}`]);
          }
        }
      }
      drawPlayer(ctx, p, d);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    wrapRef.current?.focus();
  }, []);

  useEffect(() => {
    if (asking) inputRef.current?.focus();
  }, [asking]);

  // ---------- actions ----------
  const move = useCallback(
    (d) => {
      if (asking) return;
      setDir(d);
      setPlayer((p) => {
        const nx = p.x + DIRS[d][0];
        const ny = p.y + DIRS[d][1];
        return isWalkable(nx, ny) ? { x: nx, y: ny } : p;
      });
    },
    [asking]
  );

  const inspect = useCallback(() => {
    if (asking) return;
    const tx = player.x + DIRS[dir][0];
    const ty = player.y + DIRS[dir][1];
    const ch = tileAt(tx, ty);
    if (ch === 'L') {
      const lantern = LANTERNS[`${tx},${ty}`];
      const already = lit[`${tx},${ty}`];
      setLit((l) => ({ ...l, [`${tx},${ty}`]: true }));
      setDialog([
        already ? 'The flame is still burning.' : 'You light the flame.',
        `On its base is carved the numeral ${lantern.numeral}. In the fire you see a letter: ${lantern.letter}.`,
      ]);
    } else if (ch === 'D') {
      setDialog(TEXT.D);
      setDoorMsg('');
      setAsking(true);
    } else if (TEXT[ch]) {
      setDialog(TEXT[ch]);
    } else {
      setDialog(['Nothing here but cold stone.']);
    }
  }, [asking, player, dir, lit]);

  function handleKey(e) {
    if (asking) return; // typing in the door box
    if (KEY_DIRS[e.key]) {
      e.preventDefault();
      move(KEY_DIRS[e.key]);
    } else if (['e', 'E', ' ', 'Enter'].includes(e.key)) {
      e.preventDefault();
      inspect();
    }
  }

  async function speak(e) {
    e.preventDefault();
    if (busy || !word.trim()) return;
    setBusy(true);
    const ok = await onSubmitWord(word);
    setBusy(false);
    if (ok) {
      setDoorMsg('The door grinds open…');
    } else {
      setDoorMsg('The door stays silent.');
      setWord('');
    }
  }

  const litCount = Object.keys(lit).length;

  return (
    <div className="pixel-vault">
      <div
        ref={wrapRef}
        className="pixel-stage"
        tabIndex={0}
        onKeyDown={handleKey}
        aria-label="Pixel game. Use the arrow keys to move and E to inspect."
      >
        <canvas ref={canvasRef} width={COLS * T} height={ROWS * T} className="pixel-canvas" />
        <span className="pixel-counter">
          flames {litCount}/7
        </span>
      </div>

      <div className="pixel-dialog" role="status">
        {dialog.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {asking && (
          <form className="vault-form" onSubmit={speak}>
            <label htmlFor="vault-answer" className="vault-prompt">
              speak&gt;
            </label>
            <input
              id="vault-answer"
              ref={inputRef}
              className="vault-input"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              autoComplete="off"
              spellCheck="false"
              disabled={busy}
            />
            <button type="submit" className="btn btn-gold btn-sm" disabled={busy || !word.trim()}>
              {busy ? '…' : 'Speak'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setAsking(false);
                wrapRef.current?.focus();
              }}
            >
              Step back
            </button>
          </form>
        )}
        {doorMsg && <p className={doorMsg.includes('open') ? 'vault-message ok' : 'vault-message bad'}>{doorMsg}</p>}
      </div>

      {/* On-screen controls for phones and tablets */}
      <div className="pixel-pad" aria-hidden="true">
        <button type="button" className="pixel-btn up" onClick={() => move('up')}>▲</button>
        <button type="button" className="pixel-btn left" onClick={() => move('left')}>◀</button>
        <button type="button" className="pixel-btn right" onClick={() => move('right')}>▶</button>
        <button type="button" className="pixel-btn down" onClick={() => move('down')}>▼</button>
        <button type="button" className="pixel-btn act" onClick={inspect}>E</button>
      </div>
    </div>
  );
}
