import { assertValidBoard } from "./board";

let grid_size, empty_cell, box_rows, box_cols, rows_in_box, cols_in_box;

export function findConflicts(board, config) {
  assertValidBoard(board, config);

  ({ grid_size, empty_cell, box_rows, box_cols } = config);

  rows_in_box = grid_size / box_rows;
  cols_in_box = grid_size / box_cols;

  const conflicts = new Map();

  for (let row = 0; row < grid_size; row++) {
    const cells = Array.from({ length: grid_size }, (_, col) => ({
      row,
      col,
    }));

    inspectGroup(board, cells, "row", conflicts);
  }

  for (let col = 0; col < config.grid_size; col++) {
    const cells = Array.from({ length: config.grid_size }, (_, row) => ({
      row,
      col,
    }));

    inspectGroup(board, cells, "column", conflicts);
  }

  for (let boxRow = 0; boxRow < rows_in_box; boxRow += rows_in_box) {
    for (let boxCol = 0; boxCol < cols_in_box; boxCol += cols_in_box) {
      const cells = [];

      for (let row = boxRow; row < boxRow + rows_in_box; row++) {
        for (let col = boxCol; col < boxCol + cols_in_box; col++) {
          cells.push({ row, col });
        }
      }

      inspectGroup(board, cells, "box", conflicts);
    }
  }

  const typeOrder = ["row", "column", "box"];

  return Array.from(conflicts.values())
    .map(({ row, col, value, types }) => ({
      row,
      col,
      value,
      types: typeOrder.filter((type) => types.has(type)),
    }))
    .sort((a, b) => a.row - b.row || a.col - b.col);
}

function inspectGroup(board, cells, type, conflicts) {
  const positionsByValue = new Map();

  for (const { row, col } of cells) {
    const value = board[row][col];

    if (value === empty_cell) continue;

    if (!positionsByValue.has(value)) positionsByValue.set(value, []);

    positionsByValue.get(value).push({ row, col });
  }

  for (const [value, positions] of positionsByValue) {
    if (positions.length < 2) continue;

    for (const { row, col } of positions) {
      const key = `${row}:${col}`;

      if (!conflicts.has(key))
        conflicts.set(key, { row, col, value, types: new Set() });

      conflicts.get(key).types.add(type);
    }
  }
}
