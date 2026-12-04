import { assertValidBoard, cloneBoard } from "../domain/board";
import { findConflicts } from "../domain/findConflicts";
import { findBestEmptyCell } from "./findBestEmptyCell";

export function search(config, board, maxSolutions = 1) {
  assertValidBoard(board, config);

  if (!Number.isInteger(maxSolutions) || maxSolutions < 1) {
    maxSolutions = 1;
  }

  if (findConflicts(board, config).length > 0) {
    return {
      solutionCount: 0,
      firstSolution: null,
    };
  }

  const workingBoard = cloneBoard(board);

  let solutionCount = 0;
  let solutions = [];

  backtrack();

  return {
    solutionCount,
    solutions,
  };

  function backtrack() {
    if (solutionCount >= maxSolutions) {
      return;
    }

    const cell = findBestEmptyCell(workingBoard, config);

    if (cell === null) {
      solutionCount++;
      solutions.push(cloneBoard(workingBoard));

      return;
    }

    if (cell.candidates.length === 0) {
      return;
    }

    const { row, col, candidates } = cell;

    for (const candidate of candidates) {
      workingBoard[row][col] = candidate;

      backtrack();

      workingBoard[row][col] = config.empty_cell;

      if (solutionCount >= maxSolutions) {
        break;
      }
    }
  }
}
