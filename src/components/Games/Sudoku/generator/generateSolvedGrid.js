import { cloneBoard } from "../domain/board";
import { isSolved } from "../domain/isSolved";

let base_grid,
  valid_digits,
  digits,
  grid_size,
  box_rows,
  box_cols,
  rows_in_box,
  cols_in_box,
  valid_box_rows,
  valid_box_cols;

export function generateSolvedGrid(config, seed) {
  ({ base_grid, valid_digits, grid_size, box_rows, box_cols } = config);

  digits = valid_digits.length;

  rows_in_box = grid_size / box_rows;
  cols_in_box = grid_size / box_cols;

  valid_box_rows = Array.from({ length: box_rows }, (_, i) =>
    Array.from({ length: rows_in_box }, (_, j) => i * rows_in_box + j),
  );
  valid_box_cols = Array.from({ length: box_cols }, (_, i) =>
    Array.from({ length: cols_in_box }, (_, j) => i * cols_in_box + j),
  );

  let board = cloneBoard(base_grid);

  for (let s = 0; s < seed.length - 4; s++) {
    const transformation = transformations[seed[s] % 5];
    var clonedBoard = cloneBoard(board);
    clonedBoard = transformation
      ? transformation(clonedBoard, seed.substr(s + 1, 4))
      : clonedBoard;
    if (isSolved(clonedBoard, config)) board = clonedBoard;
  }

  return board;
}

const transformations = [
  (board, s) => switchDigits(board, s),
  (board, s) => switchRow(board, s),
  (board, s) => switchColumn(board, s),
  (board, s) => switchRowBlock(board, s),
  (board, s) => switchColumnBlock(board, s),
];

function switchDigits(board, s) {
  const firstDigit = valid_digits[s % digits];
  const secondDigit = valid_digits.filter((d) => d != firstDigit)[
    s % (digits - 1)
  ];

  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === firstDigit) board[row][col] = secondDigit;
      else if (board[row][col] === secondDigit) board[row][col] = firstDigit;
    }
  }

  return board;
}

function switchRow(board, s) {
  const { first, second } = getIndexes(s, valid_box_rows);
  [board[first], board[second]] = [board[second], board[first]];

  return board;
}

function switchColumn(board, s) {
  const { first, second } = getIndexes(s, valid_box_cols);

  for (let row = 0; row < grid_size; row++) {
    [board[row][first], board[row][second]] = [
      board[row][second],
      board[row][first],
    ];
  }

  return board;
}

function switchRowBlock(board, s) {
  const { first, second } = getBlockIndexes(s, box_rows);

  var x1 = first * rows_in_box;
  var x2 = second * rows_in_box;
  for (let i = 0; i < rows_in_box; i++) {
    [board[x1 + i], board[x2 + i]] = [board[x2 + i], board[x1 + i]];
  }

  return board;
}

function switchColumnBlock(board, s) {
  const { first, second } = getBlockIndexes(s, box_cols);

  var x1 = first * cols_in_box;
  var x2 = second * cols_in_box;
  for (let row = 0; row < grid_size; row++) {
    for (let col = 0; col < cols_in_box; col++) {
      [board[row][x1 + col], board[row][x2 + col]] = [
        board[row][x2 + col],
        board[row][x1 + col],
      ];
    }
  }

  return board;
}

function getIndexes(s, v) {
  const s0 = s;
  const s1 = s.substr(0, 2);
  const s2 = s.substr(2, 2);
  const box = v[s0 % v.length];
  const first = box[s1 % box.length];
  const second = box.filter((e) => e != first)[s2 % (box.length - 1)];
  return { first, second };
}

function getBlockIndexes(s, b) {
  const s1 = s.substr(0, 2);
  const s2 = s.substr(2, 2);
  const first = s1 % b;
  const leftovers = Array.from({ length: b }, (_, index) => index).filter(
    (i) => i != first,
  );
  const second = leftovers[s2 % leftovers.length];

  return { first, second };
}
