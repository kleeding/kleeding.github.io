/**
 * NEED TO THINK ABOUT MOVING THE FOLLOWING IN UTILS (AND CLEAN UP ELSEWHERE)
 */
function createEmptyNotes(config) {
  return Array.from({ length: config.grid_size }, () =>
    Array.from({ length: config.grid_size }, () => []),
  );
}

function cloneBoard(board) {
  return board.map((row) => [...row]);
}

function isBoardSolved(config, board, solution) {
  for (let row = 0; row < config.grid_size; row++) {
    for (let col = 0; col < config.grid_size; col++) {
      if (board[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }

  return true;
}

function isValidPosition(config, row, col) {
  return (
    Number.isInteger(row) &&
    Number.isInteger(col) &&
    row >= 0 &&
    row < config.grid_size &&
    col >= 0 &&
    col < config.grid_size
  );
}

function isFixedCell(state, row, col) {
  return state.puzzle[row][col] !== 0;
}

export function createSudokuReducer(config) {
  return function sudokuReducer(state, action) {
    switch (action.type) {
      case "HYDRATE": {
        return action.payload;
      }

      case "SELECT_CELL": {
        const { row, col } = action.payload;

        if (!isValidPosition(config, row, col)) {
          return state;
        }

        return {
          ...state,
          selectedCell: { row, col },
        };
      }

      case "ENTER_VALUE": {
        const value = action.payload.value;
        const selectedCell = state.selectedCell;
        const validKeys = config.valid_digits.map((item) =>
          String(item).toUpperCase(),
        );

        if (
          !selectedCell ||
          state.isComplete ||
          !validKeys.includes(String(value))
        ) {
          return state;
        }

        const { row, col } = selectedCell;

        if (isFixedCell(state, row, col)) {
          return state;
        }

        // Note mode: toggle the selected candidate.
        if (state.isNoteMode) {
          const notes = state.notes.map((r) => r.map((c) => [...c]));

          const currentNotes = notes[row][col];

          notes[row][col] = currentNotes.includes(value)
            ? currentNotes.filter((n) => n !== value)
            : [...currentNotes, value].sort((a, b) => a - b);

          return {
            ...state,
            notes,
          };
        }

        // Normal mode: enter the value into the board.
        const board = cloneBoard(state.board);
        const notes = state.notes.map((r) => r.map((c) => [...c]));

        board[row][col] = value;
        notes[row][col] = [];

        const isComplete = isBoardSolved(config, board, state.solution);

        return {
          ...state,
          board,
          notes,
          isComplete,
        };
      }

      case "ERASE_CELL": {
        const selectedCell = state.selectedCell;

        if (!selectedCell || state.isComplete) {
          return state;
        }

        const { row, col } = selectedCell;

        if (isFixedCell(state, row, col)) {
          return state;
        }

        const board = cloneBoard(state.board);
        const notes = state.notes.map((r) => r.map((c) => [...c]));

        // Remove the entered number and all notes in this cell.
        board[row][col] = 0;
        notes[row][col] = [];

        return {
          ...state,
          board,
          notes,
          isComplete: false,
        };
      }

      case "TOGGLE_NOTE_MODE": {
        if (state.isComplete) {
          return state;
        }

        return {
          ...state,
          isNoteMode: !state.isNoteMode,
        };
      }

      case "RESTART_GAME": {
        return {
          ...state,
          board: cloneBoard(state.puzzle),
          notes: createEmptyNotes(config),
          isComplete: false,
          statsRecorded: false,
          isNoteMode: false,
          restartCount: state.restartCount + 1,
        };
      }

      default:
        return state;
    }
  };
}
