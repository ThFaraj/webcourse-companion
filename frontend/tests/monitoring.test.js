// tests/monitoring.test.js — Visit counts must use the same page names as firestore.rules allows
import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { PAGE_KINDS, pageKind } from '../src/lib/monitoring';

describe('anonymous visit counts', () => {
  test('pages are grouped by kind, never by anything personal', () => {
    expect(pageKind('/')).toBe('home');
    expect(pageKind('/modules/react')).toBe('lecture');
    expect(pageKind('/modules/react/lectures/react-l3')).toBe('lecture');
    expect(pageKind('/modules/react/labs/lab-react-l3')).toBe('lab');
    expect(pageKind('/modules/css3/cheatsheet')).toBe('helpsheet');
    expect(pageKind('/modules/css3/quiz')).toBe('modulequiz');
    expect(pageKind('/revision')).toBe('revision');
    expect(pageKind('/revision/final')).toBe('exam');
    expect(pageKind('/revision/past/final-2026-27-t1')).toBe('pastexam');
    expect(pageKind('/notes')).toBe('notes');
    expect(pageKind('/something/else')).toBe('other');
  });

  test('every kind is accepted by the Firestore rules', () => {
    const rules = readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8');
    const listed = /function pageKinds\(\) \{\s*return \[([^\]]+)\]/.exec(rules)[1];
    const allowed = listed.match(/'([a-z]+)'/g).map((s) => s.slice(1, -1));
    expect([...allowed].sort()).toEqual([...PAGE_KINDS].sort());
  });
});
