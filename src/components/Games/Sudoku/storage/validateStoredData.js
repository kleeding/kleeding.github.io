function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isValidGrid(config, grid, allowEmpty = true) {
  if (!Array.isArray(grid) || grid.length !== config.grid_size) {
    return false;
  }

  return grid.every((row) => {
    if (!Array.isArray(row) || row.length !== config.grid_size) {
      return false;
    }

    return row.every((value) => {
      if (allowEmpty && value === config.empty_cell) {
        return true;
      }

      return config.valid_digits.includes(value);
    });
  });
}

function isValidSolution(config, solution) {
  if (!isValidGrid(config, solution, false)) {
    return false;
  }

  const expected = new Set(config.valid_digits);

  for (let row = 0; row < config.grid_size; row++) {
    if (new Set(solution[row]).size !== config.grid_size) {
      return false;
    }
  }

  for (let col = 0; col < config.grid_size; col++) {
    const values = solution.map((row) => row[col]);

    if (new Set(values).size !== config.grid_size) {
      return false;
    }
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
      const values = [];

      for (let row = 0; row < config.grid_size / config.box_rows; row++) {
        for (let col = 0; col < config.grid_size / config.box_cols; col++) {
          values.push(solution[boxRow + row][boxCol + col]);
        }
      }

      if (new Set(values).size !== config.grid_size) {
        return false;
      }
    }
  }

  return expected.size === config.grid_size;
}

function isPuzzleConsistent(config, puzzle, solution) {
  for (let row = 0; row < config.grid_size; row++) {
    for (let col = 0; col < config.grid_size; col++) {
      if (puzzle[row][col] !== 0 && puzzle[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }

  return true;
}

function isBoardConsistent(config, board, puzzle) {
  for (let row = 0; row < config.grid_size; row++) {
    for (let col = 0; col < config.grid_size; col++) {
      if (puzzle[row][col] !== 0) {
        if (board[row][col] !== puzzle[row][col]) {
          return false;
        }
      }
    }
  }

  return true;
}

function isValidNotes(config, notes) {
  if (!Array.isArray(notes) || notes.length !== config.grid_size) {
    return false;
  }

  return notes.every((row) => {
    if (!Array.isArray(row) || row.length !== config.grid_size) {
      return false;
    }

    return row.every((cellNotes) => {
      if (!Array.isArray(cellNotes)) {
        return false;
      }

      if (cellNotes.length > config.grid_size) {
        return false;
      }

      const uniqueNotes = new Set(cellNotes);

      if (uniqueNotes.size !== cellNotes.length) {
        return false;
      }

      return cellNotes.every((note) => config.valid_digits.includes(note));
    });
  });
}

function validateCurrentGame(config, game) {
  if (!isObject(game)) {
    return null;
  }

  const { timeBucket, seed, puzzle, solution, board, notes, completed } = game;

  if (!Number.isSafeInteger(timeBucket) || timeBucket < 0) {
    return null;
  }

  if (typeof seed !== "string" || !/^\d{1,78}$/.test(seed)) {
    return null;
  }

  if (BigInt(seed) >= 2n ** 256n) {
    return null;
  }

  if (
    !isValidSolution(config, solution) ||
    !isValidGrid(config, puzzle) ||
    !isValidGrid(config, board)
  ) {
    return null;
  }

  if (!isPuzzleConsistent(config, puzzle, solution)) {
    return null;
  }

  if (!isBoardConsistent(config, board, puzzle)) {
    return null;
  }

  if (typeof completed !== "boolean") {
    return null;
  }

  if (completed && JSON.stringify(board) !== JSON.stringify(solution)) {
    return null;
  }

  if (!isValidNotes(config, notes)) {
    return null;
  }

  return {
    timeBucket,
    seed,
    puzzle: puzzle.map((row) => [...row]),
    solution: solution.map((row) => [...row]),
    board: board.map((row) => [...row]),
    notes: notes.map((row) => row.map((cellNotes) => [...cellNotes])),
    completed,
  };
}

export function validateStoredData(config, data) {
  if (!isObject(data)) {
    return {
      data: null,
      warning: "Stored application data is invalid.",
    };
  }

  const currentGame = validateCurrentGame(config, data);

  const warning = currentGame
    ? null
    : "Saved game data was invalid and will be regenerated.";

  return {
    currentGame,
    warning,
  };
}
