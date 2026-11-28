import {mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {Cube, moveName} from './cube.mjs';
import {initTables} from './twophase.mjs';
import {solveBest} from './solver.mjs';
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
for (const id of readdirSync(input).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(input, id, 'cube.txt'), 'utf8').trim());
  if (!cube) throw new Error('Invalid cube');
  const moves = solveBest(cube);
  mkdirSync(join(output, id), {recursive: true});
  writeFileSync(join(output, id, 'solution.txt'), moves.map(moveName).join(' ') + '\n');
}
