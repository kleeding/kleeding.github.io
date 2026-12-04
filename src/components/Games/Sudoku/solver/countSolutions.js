import { search } from "./search";

export function countSolutions(config, board, maxSolutions = 2) {
  const result = search(config, board, maxSolutions);

  return result.solutionCount;
}
