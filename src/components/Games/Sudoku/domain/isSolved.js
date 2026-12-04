import { isValidBoard } from "./board";
import { findConflicts } from "./findConflicts";

export function isSolved(board, config) {
  if (!isValidBoard(board, config)) return false;

  const hasEmptyCells = board.some((row) =>
    row.some((value) => value === config.empty_cell),
  );

  if (hasEmptyCells) return false;

  return findConflicts(board, config).length === 0;
}
