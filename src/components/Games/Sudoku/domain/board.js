export function isValidBoardShape(board, grid_size) {
  return (
    Array.isArray(board) &&
    board.length === grid_size &&
    board.every((row) => Array.isArray(row) && row.length === grid_size)
  );
}

export function isValidBoard(board, config) {
  if (!isValidBoardShape(board, config.grid_size)) return false;

  return board.every((row) =>
    row.every((value) => config.valid_digits.includes(value)),
  );
}

export function assertValidBoardShape(board, grid_size) {
  if (!isValidBoardShape(board, grid_size)) {
    throw new TypeError("Invalid Sudoku board. Expected a 9x9 array.");
  }
}

export function assertValidBoard(board, config) {
  assertValidBoardShape(board, config.grid_size);

  for (let row = 0; row < config.grid_size; row++) {
    for (let col = 0; col < config.grid_size; col++) {
      const value = board[row][col];

      if (!config.valid_digits.includes(value) && value != config.empty_cell) {
        console.log("HERE", config.valid_digits, value, board[row]);
        throw new TypeError(
          `Invalid value at row ${row + 1}, column ${col + 1}.`,
        );
      }
    }
  }
}

export function isValidPosition(row, col, grid_size) {
  return (
    Number.isInteger(row) &&
    Number.isInteger(col) &&
    row >= 0 &&
    row < grid_size &&
    col >= 0 &&
    col < grid_size
  );
}

export function assertValidPosition(row, col, grid_size) {
  if (!isValidPosition(row, col, grid_size))
    throw new RangeError(`Invalid Sudoku position: row ${row}, column ${col}.`);
}

export function cloneBoard(board) {
  return board.map((row) => [...row]);
}
