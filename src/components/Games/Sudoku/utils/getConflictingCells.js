export function getConflictingCells(config, board) {
  const conflicts = new Set();

  function checkGroup(cells) {
    const seen = new Map();

    cells.forEach(({ row, col }) => {
      const value = board[row][col];

      if (value === config.empty_cell) {
        return;
      }

      if (!seen.has(value)) {
        seen.set(value, []);
      }

      seen.get(value).push({ row, col });
    });

    seen.forEach((positions) => {
      if (positions.length > 1) {
        positions.forEach(({ row, col }) => {
          conflicts.add(`${row}-${col}`);
        });
      }
    });
  }

  for (let row = 0; row < config.grid_size; row++) {
    const cells = Array.from({ length: config.grid_size }, (_, col) => ({
      row,
      col,
    }));

    checkGroup(cells);
  }

  for (let col = 0; col < config.grid_size; col++) {
    const cells = Array.from({ length: config.grid_size }, (_, row) => ({
      row,
      col,
    }));

    checkGroup(cells);
  }

  for (
    let boxRow = 0;
    boxRow < config.grid_size;
    boxRow += config.grid_size / config.box_rows
  ) {
    for (
      let boxCol = 0;
      boxCol < config.grid_size;
      boxCol += config.grid_size / config.box_cols
    ) {
      const cells = [];

      for (
        let row = boxRow;
        row < boxRow + config.grid_size / config.box_rows;
        row++
      ) {
        for (
          let col = boxCol;
          col < boxCol + config.grid_size / config.box_cols;
          col++
        ) {
          cells.push({ row, col });
        }
      }

      checkGroup(cells);
    }
  }

  return conflicts;
}

export function areInSameBox(config, rowA, colA, rowB, colB) {
  const rowsInBox = config.grid_size / config.box_rows;
  const colsInBox = config.grid_size / config.box_cols;

  return (
    Math.floor(rowA / rowsInBox) === Math.floor(rowB / rowsInBox) &&
    Math.floor(colA / colsInBox) === Math.floor(colB / colsInBox)
  );
}
