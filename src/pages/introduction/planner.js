// Four-way movement on a small, illustrative grid. Coordinates refer to cell centres.
const size = 14;
export const blocks = [
  // column, row, width, depth, illustrated height
  [0, 4, 3, 2, 29], [0, 7, 2, 3, 48], [2, 1, 3, 2, 67],
  [4, 5, 2, 4, 66], [3, 11, 2, 1, 10], [6, 0, 2, 3, 34],
  [7, 4, 3, 2, 24], [8, 8, 2, 3, 23], [6, 12, 2, 2, 41],
  [10, 1, 2, 3, 60], [12, 7, 2, 2, 24], [11, 10, 3, 2, 37],
  [10, 12, 1, 1, 18],
];

export const routes = [
  [[1, 13], [13, 2]],
  [[13, 5], [6, 5]],
  [[0, 11], [11, 13]],
  [[12, 13], [3, 9]],
];

export function walkable([x, y]) {
  return x >= 0 && y >= 0 && x < size && y < size &&
    !blocks.some(([a, b, w, d]) => x >= a && x < a + w && y >= b && y < b + d);
}

const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const distance = ([x, y], [u, v]) => Math.abs(x - u) + Math.abs(y - v);

export function findPath(start, goal) {
  if (!walkable(start) || !walkable(goal)) return [];
  const frontier = [{ point: start, cost: 0, score: distance(start, goal) }];
  const costs = new Map([[String(start), 0]]);
  while (frontier.length) {
    // Break equal A* scores in favour of the cell closer to the goal.
    frontier.sort((a, b) => a.score - b.score || b.cost - a.cost);
    const current = frontier.shift();
    if (!distance(current.point, goal)) {
      const path = [];
      for (let node = current; node; node = node.parent) path.push(node.point);
      return path.reverse();
    }
    const [x, y] = current.point;
    for (const [dx, dy] of directions) {
      const next = [x + dx, y + dy];
      const cost = current.cost + 1;
      if (!walkable(next) || cost >= (costs.get(String(next)) ?? Infinity)) continue;
      costs.set(String(next), cost);
      frontier.push({ point: next, cost, score: cost + distance(next, goal), parent: current });
    }
  }
  return [];
}
