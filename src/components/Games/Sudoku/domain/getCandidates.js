import { assertValidBoardShape, assertValidPosition } from "./board";

export function getCandidates(config, board, row, col) {
  assertValidBoardShape(board, config.grid_size);
  assertValidPosition(row, col, config.grid_size);

  const currentValue = board[row][col];

  if (currentValue !== config.empty_cell) {
    if (!config.valid_digits.includes(currentValue)) {
      throw new TypeError("Invalid value in the selected cell.");
    }
    return [];
  }

  const usedDigits = new Set();

  for (let index = 0; index < config.grid_size; index++) {
    addDigit(board[row][index]);
    addDigit(board[index][col]);
  }

  const boxStartRow =
    (Math.floor(row / (config.grid_size / config.box_rows)) *
      config.grid_size) /
    config.box_rows;
  const boxStartCol =
    (Math.floor(col / (config.grid_size / config.box_cols)) *
      config.grid_size) /
    config.box_cols;

  for (
    let r = boxStartRow;
    r < boxStartRow + config.grid_size / config.box_rows;
    r++
  ) {
    for (
      let c = boxStartCol;
      c < boxStartCol + config.grid_size / config.box_cols;
      c++
    ) {
      addDigit(board[r][c]);
    }
  }

  return config.valid_digits.filter((digit) => !usedDigits.has(digit));

  function addDigit(value) {
    if (value === config.empty_cell) return;

    if (!config.valid_digits.includes(value)) {
      throw new TypeError(
        "Board contains an invalid value in a related row, column or box.",
      );
    }

    usedDigits.add(value);
  }
}
