// src/lab/labModel.js — Turns a lab from course.json into the shape the workspace uses,
// and saves the learner's code so a refresh (or another device) never loses their work.

import { clearCode, readSavedCode, saveCode } from '../utils/labStorage';

const DEFAULT_FILE = { html: 'index.html', js: 'script.js', react: 'App.jsx', node: 'server.js' };

// Older labs used mode "code" for React and Node; work out which runtime they need.
function resolveMode(lab, files) {
  if (lab.mode && lab.mode !== 'code') return lab.mode;
  const names = files.map((f) => f.name).join(' ');
  if (/\.jsx\b/.test(names)) return 'react';
  return 'node';
}

export function normalizeLab(lab) {
  let files;
  if (Array.isArray(lab.files) && lab.files.length > 0) {
    files = lab.files.map((f) => ({
      name: f.name,
      starterCode: f.starterCode ?? '',
      solutionCode: f.solutionCode ?? f.starterCode ?? '',
      readOnly: Boolean(f.readOnly),
    }));
  } else {
    const guess = lab.mode === 'code' ? (/\bimport\b|<\w+[\s>]/.test(lab.starterCode || '') ? 'react' : 'node') : lab.mode;
    files = [
      {
        name: DEFAULT_FILE[guess] || 'index.html',
        starterCode: lab.starterCode || '',
        solutionCode: lab.solutionCode || '',
        readOnly: false,
      },
    ];
  }
  const mode = resolveMode(lab, files);
  const entry = lab.entry || files[0].name;

  const toList = (v) => (Array.isArray(v) ? v : v ? [v] : []);

  return {
    ...lab,
    mode,
    files,
    entry,
    story: toList(lab.story),
    steps: toList(lab.steps),
    walkthrough: toList(lab.walkthrough).length ? toList(lab.walkthrough) : toList(lab.tasks),
    pitfalls: toList(lab.pitfalls).length ? toList(lab.pitfalls) : toList(lab.hints),
    requests: toList(lab.requests),
    concepts: toList(lab.concepts),
  };
}

export function starterFiles(lab) {
  return Object.fromEntries(lab.files.map((f) => [f.name, f.starterCode]));
}

export function solutionFiles(lab) {
  return Object.fromEntries(lab.files.map((f) => [f.name, f.solutionCode]));
}

// The learner's code is saved by utils/labStorage.js (this browser + their account, encrypted)
export function loadSavedFiles(lab) {
  const fresh = starterFiles(lab);
  const saved = readSavedCode(lab.id);
  if (!saved || typeof saved !== 'object') return fresh;
  // Only keep files that still exist in this lab (the lab may have been updated since)
  const merged = { ...fresh };
  Object.keys(saved).forEach((name) => {
    if (name in merged && typeof saved[name] === 'string') merged[name] = saved[name];
  });
  return merged;
}

export function saveFiles(labId, files) {
  saveCode(labId, files);
}

export function clearSavedFiles(labId) {
  clearCode(labId);
}

export function readPref(key, fallback) {
  try {
    const raw = localStorage.getItem(`swe381_lab_pref_${key}`);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writePref(key, value) {
  try {
    localStorage.setItem(`swe381_lab_pref_${key}`, JSON.stringify(value));
  } catch {
    // ignore
  }
}
