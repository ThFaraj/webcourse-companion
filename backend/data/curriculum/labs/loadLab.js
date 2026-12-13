// labs/loadLab.js — reads a lab's starter and solution files from disk.
//
// Every lab lives in its own folder:   labs/<module>/<lab-id>/starter/...   and   .../solution/...
// The files are real files (index.html, App.jsx, routes/courseRoutes.js...), so you can open and edit
// them in VS Code with full syntax highlighting. A file that only exists in starter/ is the same in
// the solution (and the other way round).

const fs = require('fs');
const path = require('path');

function read(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
}

/**
 * @param {string} moduleSlug  e.g. 'nodejs'
 * @param {string} labId       e.g. 'lab-node-l11'
 * @param {(string|{name: string, readOnly?: boolean})[]} files  in the order the editor shows them
 */
function labFiles(moduleSlug, labId, files) {
  const base = path.join(__dirname, moduleSlug, labId);
  return files.map((entry) => {
    const { name, readOnly = false } = typeof entry === 'string' ? { name: entry } : entry;
    const starter = read(path.join(base, 'starter', name));
    const solution = read(path.join(base, 'solution', name));
    if (starter === null && solution === null) {
      throw new Error(`Lab file not found: labs/${moduleSlug}/${labId}/(starter|solution)/${name}`);
    }
    return {
      name,
      starterCode: starter ?? solution,
      solutionCode: solution ?? starter,
      ...(readOnly ? { readOnly: true } : {}),
    };
  });
}

module.exports = { labFiles };
