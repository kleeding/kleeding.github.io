import { assertValidBoard } from "../domain/board";
import { getCandidates } from "../domain/getCandidates";

export function findBestEmptyCell(board, config) {
  assertValidBoard(board, config);

  let bestCell = null;

  for (let row = 0; row < config.grid_size; row++) {
    for (let col = 0; col < config.grid_size; col++) {
      if (board[row][col] !== config.empty_cell) {
        continue;
      }

      const candidates = getCandidates(config, board, row, col);

      if (bestCell === null || candidates.length < bestCell.candidates.length) {
        bestCell = {
          row,
          col,
          candidates,
        };
      }

      // No candidate means this branch cannot produce a solution.
      if (candidates.length === 0) {
        return bestCell;
      }
    }
  }

  return bestCell;
}
