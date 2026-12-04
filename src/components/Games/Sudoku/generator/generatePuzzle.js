import { generateSolvedGrid } from "./generateSolvedGrid";
import { removeClues } from "./removeClues";

export function generatePuzzle(config, timeBucket, seed) {
  const solution = generateSolvedGrid(config, seed);
  const puzzle = removeClues(config, solution, seed);

  return {
    seed,
    timeBucket: timeBucket,
    solution,
    puzzle,
  };
}
