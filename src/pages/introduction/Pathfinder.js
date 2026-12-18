import { useState } from 'react';
import { LuBox, LuRotateCcw, LuRoute, LuShuffle } from 'react-icons/lu';
import { blocks, findPath, routes } from './planner';

// Isometric projection of the same cells used by the planner.
const project = ([x, y], h = 0) => [320 + (x - y) * 21, 64 + (x + y) * 12 - h];

function Block({ block }) {
  const [x, y, w, d, h] = block;
  const [u, v] = project([x - 0.44, y - 0.44]);
  const a = (w - 0.12) * 21;
  const b = (d - 0.12) * 21;
  const l = (w - 0.12) * 12;
  const r = (d - 0.12) * 12;
  const roof = 'M0 0 l' + a + ' ' + l + ' l' + -b + ' ' + r + ' l' + -a + ' ' + -l + ' Z';
  return (
    <g transform={'translate(' + u + ' ' + v + ')'} stroke="var(--edge)" strokeWidth=".95" strokeLinejoin="round">
      <path d={'M' + -b + ' ' + r + 'l' + a + ' ' + l + 'v-' + h + 'l' + -a + ' ' + -l + 'Z'} fill="url(#west)" />
      <path d={'M' + a + ' ' + l + 'l' + -b + ' ' + r + 'v-' + h + 'l' + b + ' ' + -r + 'Z'} fill="url(#east)" />
      <g transform={'translate(0 -' + h + ')'}>
        <path d={roof} fill="url(#roof)" />
        {h > 40 && (
          <path d={roof} transform={'translate(' + (a - b) * .06 + ' ' + (l + r) * .06 + ') scale(.88)'}
            strokeWidth=".8" opacity=".68" fill="none" />
        )}
      </g>
    </g>
  );
}

function Markers({ start, goal }) {
  const [sx, sy] = project(start);
  const [gx, gy] = project(goal);
  return (
    <>
      <g transform={'translate(' + sx + ' ' + sy + ')'}>
        <ellipse rx="27" ry="15" fill="currentColor" opacity=".1" />
        <ellipse rx="17" ry="10" fill="var(--paper)" stroke="currentColor" strokeWidth="3" />
        <ellipse rx="9" ry="5" fill="currentColor" />
      </g>
      <g transform={'translate(' + gx + ' ' + gy + ')'}>
        <ellipse rx="27" ry="15" fill="currentColor" opacity=".1" />
        <ellipse rx="16" ry="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <ellipse rx="7" ry="4" fill="currentColor" />
        <path fill="url(#pin)" d="M0-4C-3-9-19-26-19-38a19 19 0 0 1 38 0C19-26 3-9 0-4Z" />
        <circle cy="-38" r="7.5" fill="white" />
      </g>
    </>
  );
}

const sortedBlocks = [...blocks].sort(([x, y], [u, v]) => x + y - u - v);

const projectPath = path => path.map(point => project(point).join(',')).join(' ');

function Obstacle({ cell }) {
  const [x, y] = project(cell);
  return (
    <g className="obstacle" style={{ transform: 'translate(' + x + 'px,' + y + 'px)' }}
      stroke="#a8400b" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M-19 -19L0 -8V11L-19 0Z" fill="#ff994c" />
      <path d="M19 -19L0 -8V11L19 0Z" fill="#e16121" />
      <path d="M0 -30L19 -19L0 -8L-19 -19Z" fill="#ffca80" />
    </g>
  );
}

export default function Pathfinder() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('ready');
  const { start, goal, from, to } = routes[index];
  const original = findPath(start, goal, from);
  const moved = phase !== 'ready';
  const blocked = phase === 'blocked';
  const path = phase === 'replanned' ? findPath(start, goal, to) : original;
  const points = projectPath(path);
  const steps = original.length - 1;
  const status = blocked ? 'Path blocked' : moved ? steps + ' to ' + (path.length - 1) + ' steps' : steps + ' steps';
  const actions = {
    ready: [LuBox, 'Move obstacle', 'blocked'],
    blocked: [LuRoute, 'Replan', 'replanned'],
    replanned: [LuRotateCcw, 'Reset', 'ready'],
  };
  const [Icon, label, next] = actions[phase];
  return (
    <figure className="pathfinder">
      <svg className="scene" viewBox="0 0 640 408" role="img"
        aria-label={blocked ? 'The orange cube blocks the dashed route.' : moved
          ? 'A blue detour avoids the orange cube. The dashed line shows the original route.'
          : 'A blue A* path between buildings. Move the orange cube to block the route.'}>
        <defs>
          <pattern id="grid" width="42" height="24" y="16" patternUnits="userSpaceOnUse" x="5">
            <path d="M-1-.57 43 24.57M-1 24.57 43-.57" stroke="var(--grid)" strokeWidth="1" />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".5" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="extent"><rect width="640" height="408" fill="url(#fade)" /></mask>
          {['east', 'west', 'roof', 'pin'].map(id => (
            <linearGradient id={id} key={id} x2="0.45" y2="1">
              <stop stopColor={'var(--' + id + '-top)'} />
              <stop offset="1" stopColor={'var(--' + id + '-base)'} />
            </linearGradient>
          ))}
          <filter id="shade" x="-60%" width="220%" y="-60%" height="220%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <rect width="640" height="408" fill="url(#grid)" mask="url(#extent)" />
        <g opacity=".26" fill="var(--shadow)" filter="url(#shade)">
          {blocks.map(([x, y, w, d, h]) => (
            <polygon key={x + '-' + y} transform={'translate(' + h * 0.2 + ' 7)'}
              points={[[x, y], [x + w, y], [x + w, y + d], [x, y + d]].map(([i, j]) => project([i - 0.5, j - 0.5]).join(',')).join(' ')} />
          ))}
        </g>
        {moved && <polyline className="previous" points={projectPath(original)} fill="none"
          stroke="var(--subtle)" strokeWidth="4" strokeDasharray="6 8" strokeLinecap="round" />}
        {!blocked && <polyline key={index} className="trace" pathLength="1" points={points}
          fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}
        {sortedBlocks.map(block => <Block key={block.join()} block={block} />)}
        {/* Keep the hidden sections visible as faint lines behind the buildings. */}
        {moved && <polyline points={projectPath(original)} fill="none" stroke="var(--subtle)"
          strokeWidth="2" strokeDasharray="6 8" />}
        {!blocked && <polyline points={points} fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinejoin="round" opacity=".78" />}
        <Obstacle key={'cube-' + index} cell={moved ? to : from} />
        <Markers start={start} goal={goal} />
      </svg>
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <LuRoute aria-hidden="true" /> A* pathfinding
          <span className="steps"><span className="sr-only">Route {index + 1}, </span>{status}</span>
        </span>
        <div className="route-controls">
          <button type="button" onClick={() => {
            setIndex((index + 1) % routes.length);
            setPhase('ready');
          }}>
            <LuShuffle aria-hidden="true" />New route
          </button>
          <button type="button" className="route-action" onClick={() => setPhase(next)}>
            <Icon aria-hidden="true" />{label}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
