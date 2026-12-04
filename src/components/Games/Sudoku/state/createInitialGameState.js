export function createEmptyNotes(config) {
  return Array.from({ length: config.grid_size }, () =>
    Array.from({ length: config.grid_size }, () => []),
  );
}

function cloneBoard(board) {
  return board.map((row) => [...row]);
}

function normaliseNotes(config, notes) {
  if (!Array.isArray(notes) || notes.length !== config.grid_size) {
    return createEmptyNotes(config);
  }

  return notes.map((row, r) =>
    Array.from({ length: config.grid_size }, (_, c) => {
      const cellNotes = row?.[c];

      if (!Array.isArray(cellNotes)) {
        return [];
      }

      return [...new Set(cellNotes)].filter((value) =>
        config.valid_digits.includes(value),
      );
    }),
  );
}

export function createInitialGameState(config, game) {
  const puzzle = cloneBoard(game.puzzle);

  // Restore saved progress, or start from the original puzzle.
  const board = game.board ? cloneBoard(game.board) : cloneBoard(puzzle);

  return {
    status: "ready",

    // Immutable original puzzle.
    puzzle,

    // Original completed solution.
    solution: cloneBoard(game.solution),

    // Player's editable board.
    board,

    // Pencil notes for each cell.
    notes: normaliseNotes(config, game.notes),

    // Currently selected cell.
    selectedCell: null,

    // Whether number entry adds pencil notes.
    isNoteMode: false,

    // Whether the puzzle has been completed.
    isComplete: Boolean(game.completed),

    // Preserve generation metadata.
    seed: game.seed,
    timeBucket: game.timeBucket,

    // Used to signal a game restart.
    restartCount: 0,
  };
}
