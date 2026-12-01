# Deterministic cube solver

Prepared for [make.fun Rubik solver](https://make.fun/bounty/rubiks-cube-solver-01-run-20261129). No official server grade is claimed.

The MIT-licensed make.fun two-phase baseline is preserved with its NOTICE and LICENSE. The new solver first preserves the baseline solution, then spends 3,000,000 search nodes on the original cube and 3,000,000 on its inverse, keeping only shorter verified solutions. No wall-clock cutoff or random input influences the result.

Run `node main.ts` with `/input/<id>/cube.txt` and `/output/`, or set MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR to local test directories.

Official practice set: all 10 solved, score 654622 versus baseline 564967. Two independently computed solutions matched for each instance. This is local practice evidence, not an official grade or a guarantee on the sealed final set. Local Docker runs on Node v22.23.2 passed twice with 1 CPU, 512 MB, 64-process limit, no network and a read-only root. Complete-set runtime was 10.560 and 9.961 seconds, and all 10 output files were byte-identical. The official server grader has not run.

The solver was prepared before this round opened and is preserved here with its original history. The public entry repository was created after the round opened on 2026-11-29 12:00 UTC. Account and entry signatures require the owner; this project does not contain wallet material.
