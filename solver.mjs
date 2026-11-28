import { Cube } from './cube.mjs';
import { solve } from './twophase.mjs';

export function inverse(cube) {
  const out = new Cube();
  for (let i = 0; i < 8; i++) {
    out.cp[cube.cp[i]] = i;
    out.co[cube.cp[i]] = (3 - cube.co[i]) % 3;
  }
  for (let i = 0; i < 12; i++) {
    out.ep[cube.ep[i]] = i;
    out.eo[cube.ep[i]] = cube.eo[i];
  }
  return out;
}
export function invertMoves(moves) {
  return moves.toReversed().map(m => Math.floor(m / 3) * 3 + 2 - m % 3);
}
export function solveBest(cube) {
  // Always preserve a valid baseline answer before spending a fixed improvement budget.
  let best = solve(cube, {maxLength: 22, first: true}).moves;
  if (!best) throw new Error('No baseline solution');
  const direct = solve(cube, {maxLength: best.length - 1, nodes: 3000000}).moves;
  if (direct && direct.length < best.length) best = direct;
  const reverse = solve(inverse(cube), {maxLength: best.length - 1, nodes: 3000000}).moves;
  if (reverse && reverse.length < best.length) best = invertMoves(reverse);
  if (!cube.clone().apply(best).isSolved()) throw new Error('Internal solution verification failed');
  return best;
}
