import { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { findPath, routes, walkable } from './pages/introduction/planner';

describe('portfolio', () => {
  let root;
  beforeEach(() => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<App />));
  });
  afterEach(() => {
    act(() => root.unmount());
    document.body.replaceChildren();
    delete document.documentElement.dataset.theme;
    localStorage.clear();
  });

  test('shows current work and makes the research and CV accessible', () => {
    expect(document.querySelector('h1').textContent).toContain('Jimin Ryu');
    expect(document.querySelector('#experience h3').textContent).toBe('Ericsson');
    expect(document.querySelector('#research a').href).toContain('doi.org/10.1109/ISMAR67309.2025.00097');
    expect(document.querySelector('a[download]').pathname).toBe('/Jimin_Ryu_CV.pdf');
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      expect(document.querySelector(link.hash)).not.toBeNull();
    });
  });

  test('offers contact links once, in the introduction', () => {
    expect(document.querySelector('#contact, a[href="#contact"]')).toBeNull();
    for (const selector of ['a[href^="mailto:"]', 'a[aria-label="LinkedIn"]', 'a[aria-label="GitHub"]']) {
      expect(document.querySelectorAll(selector)).toHaveLength(1);
      expect(document.querySelector('#about ' + selector)).not.toBeNull();
    }
  });

  test('keeps academic outreach separate from the three main roles', () => {
    const experience = document.querySelector('#experience');
    expect(Array.from(experience.querySelectorAll('h3'), el => el.textContent)).toEqual([
      'Ericsson', 'Dassault Systèmes', 'Hanyang University',
    ]);
    expect(experience.querySelector('details')).toBeNull();
    expect(document.querySelector('#outreach h2').textContent).toBe('Academic Outreach');
    expect(document.querySelector('#outreach h3').textContent).toBe('Royal Academy of Engineering');
  });

  test('closes the mobile menu after a navigation choice', () => {
    const button = document.querySelector('[aria-controls="navigation"]');
    act(() => button.click());
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const link = document.querySelector('nav a[href="#projects"]');
    link.addEventListener('click', event => event.preventDefault());
    act(() => link.click());
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  test('saves the selected theme', () => {
    act(() => document.querySelector('.theme').click());
    expect(localStorage.getItem('darkMode')).toBe('true');
    expect(document.documentElement.dataset.theme).toBe('dark');
    act(() => document.querySelector('.theme').click());
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('darkMode')).toBe('false');
  });

  test('shows both prompt conditions and the matching dissertation figures', () => {
    const values = Array.from(document.querySelectorAll('.results td'), cell => cell.textContent);
    expect(values).toEqual(['0 / 39', '0 / 39', '12 / 39', '10 / 39']);
    expect(document.querySelectorAll('.comparison img')).toHaveLength(3);
    expect(document.querySelector('.comparison a').hash).toBe('#page=47');
  });

  test('blocks, replans and resets the same trip', () => {
    const points = selector => document.querySelector(selector)?.getAttribute('points');
    const action = document.querySelector('.route-action');
    const original = points('.trace');
    act(() => action.click());
    expect(points('.trace')).toBeUndefined();
    expect(points('.previous')).toBe(original);
    act(() => action.click());
    expect(points('.trace')).not.toBe(original);
    expect(points('.previous')).toBe(original);
    act(() => action.click());
    expect(points('.trace')).toBe(original);
    expect(points('.previous')).toBeUndefined();
  });

  test('a new route changes the rendered path', () => {
    const points = () => document.querySelector('.trace').getAttribute('points');
    const before = points();
    act(() => document.querySelector('.pathfinder button').click());
    expect(points()).not.toBe(before);
  });
});

test.each(routes)('replans from $start to $goal after a cube moves', ({ start, goal, from, to }) => {
  expect(walkable(from)).toBe(true);
  expect(walkable(to)).toBe(true);
  const original = findPath(start, goal, from);
  expect(original).toContainEqual(to);
  expect(original).not.toContainEqual(from);
  const detour = findPath(start, goal, to);
  expect(detour).not.toContainEqual(to);
  for (const path of [original, detour]) {
    expect(path[0]).toEqual(start);
    expect(path[path.length - 1]).toEqual(goal);
    expect(path.every(walkable)).toBe(true);
    path.slice(1).forEach(([x, y], i) => {
      expect(Math.abs(x - path[i][0]) + Math.abs(y - path[i][1])).toBe(1);
    });
  }
});

test('A* rejects blocked goals and takes a shortest available detour', () => {
  expect(findPath([0, 0], [0, 4])).toEqual([]);
  expect(findPath([0, 0], [0, 0])).toEqual([[0, 0]]);
  expect(findPath([0, 3], [0, 6])).toHaveLength(10);
});
