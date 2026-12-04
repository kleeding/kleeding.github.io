import { cloneBoard } from "../domain/board";
import { countSolutions } from "../solver/countSolutions";

export function removeClues(config, solution, seed) {
  var puzzle = cloneBoard(solution);

  var cluePositions = Array.from(
    { length: config.grid_size ** 2 },
    (_, index) => index + 1,
  );

  let s = 0;
  while (cluePositions.length > 0) {
    const index = (seed[s] + seed[s + 1]) % cluePositions.length;
    const cluePos = cluePositions[index];

    const row = Math.floor((cluePos - 1) / config.grid_size);
    var col = cluePos % config.grid_size;
    puzzle = removeClue(config, puzzle, row, col);
    cluePositions.splice(index, 1);
    s = s == seed.length - 2 ? 0 : s + 1;
  }

  // OLD IMPLEMENTATION - DOESN'T WORK FOR 16 x 16 (BUT THEN NEITHER DOES THE ABOVE >.>)
  // for (let s = 0; s < seed.length - 1 && cluePositions.length > 0; s++) {
  //   const index = (seed[s] + seed[s + 1]) % cluePositions.length;
  //   const cluePos = cluePositions[index];

  //   const row = Math.floor((cluePos - 1) / config.grid_size);
  //   var col = cluePos % config.grid_size;

  //   puzzle = removeClue(config, puzzle, row, col);
  //   cluePositions.splice(index, 1);
  // }

  return puzzle;
}

function removeClue(config, board, row, col) {
  var clonedBoard = cloneBoard(board);

  clonedBoard[row][col] = 0;
  if (countSolutions(config, clonedBoard, 2) > 1) {
    return board;
  }

  return clonedBoard;
}
