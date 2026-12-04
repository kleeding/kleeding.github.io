import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";

import { createSudokuReducer } from "../state/sudokuReducer";
import { createInitialGameState } from "../state/createInitialGameState";
import { getConflictingCells } from "../utils/getConflictingCells";

const initialState = {
  status: "loading",
};

export function useGame({ initialGame, onPersist, config }) {
  const reducer = useMemo(() => createSudokuReducer(config), [config]);
  const [state, dispatch] = useReducer(reducer, initialState);

  const hydrated = useRef(false);
  const onPersistRef = useRef(onPersist);

  onPersistRef.current = onPersist;

  const gameKey = initialGame
    ? `${initialGame?.currentGame?.timeBucket}:${initialGame?.currentGame?.seed}`
    : null;

  useEffect(() => {
    if (!initialGame && !initialGame?.currentGame) {
      return;
    }

    var input = initialGame?.currentGame ?? initialGame;

    hydrated.current = true;

    dispatch({
      type: "HYDRATE",
      payload: createInitialGameState(config, input),
    });
  }, [gameKey]);

  /**
   * Create a storage-compatible snapshot.
   *
   * UI-only state such as cell selection is deliberately excluded.
   */
  const persistedGame = useMemo(() => {
    if (state.status !== "ready") {
      return null;
    }

    return {
      timeBucket: state.timeBucket,
      seed: state.seed,

      puzzle: state.puzzle.map((row) => [...row]),
      solution: state.solution.map((row) => [...row]),
      board: state.board.map((row) => [...row]),

      notes: state.notes.map((row) => row.map((cellNotes) => [...cellNotes])),

      completed: state.isComplete,
    };
  }, [state]);

  /**
   * Automatically persist player changes.
   *
   * This runs after number entry, erasing, notes changes
   * and restarting the puzzle.
   */
  useEffect(() => {
    if (!hydrated.current || !persistedGame) {
      return;
    }

    onPersistRef.current?.(persistedGame);
  }, [persistedGame]);

  // -------------------------
  // Player actions
  // -------------------------

  const selectCell = useCallback((row, col) => {
    dispatch({
      type: "SELECT_CELL",
      payload: { row, col },
    });
  }, []);

  const enterValue = useCallback((value) => {
    dispatch({
      type: "ENTER_VALUE",
      payload: { value },
    });
  }, []);

  const eraseCell = useCallback(() => {
    dispatch({
      type: "ERASE_CELL",
    });
  }, []);

  const toggleNoteMode = useCallback(() => {
    dispatch({
      type: "TOGGLE_NOTE_MODE",
    });
  }, []);

  const restartGame = useCallback(() => {
    dispatch({
      type: "RESTART_GAME",
    });
  }, []);

  // -------------------------
  // Derived game information
  // -------------------------

  const conflicts = useMemo(() => {
    if (state.status !== "ready") {
      return new Set();
    }

    return getConflictingCells(config, state.board);
  }, [state.status, state.board, config]);

  /**
   * Returns whether a cell contains an original clue.
   */
  const isGivenCell = useCallback(
    (row, col) => {
      if (state.status !== "ready") {
        return false;
      }

      return state.puzzle[row][col] !== 0;
    },
    [state.status, state.puzzle],
  );

  /**
   * Count how many times a number appears on the board.
   */
  const numberCounts = useMemo(() => {
    if (state.status !== "ready") {
      return {};
    }

    const counts = {};

    config.valid_digits.forEach((value) => {
      counts[value] = 0;
    });

    state.board.forEach((row) => {
      row.forEach((number) => {
        if (number !== 0) {
          counts[number]++;
        }
      });
    });

    return counts;
  }, [state.status, state.board, config.valid_digits]);

  return {
    status: state.status,

    // Game state.
    board: state.board,
    puzzle: state.puzzle,
    notes: state.notes,

    selectedCell: state.selectedCell,
    isNoteMode: state.isNoteMode,
    isComplete: state.isComplete,

    conflicts,
    numberCounts,

    restartCount: state.restartCount,

    // Player actions.
    selectCell,
    enterValue,
    eraseCell,
    toggleNoteMode,
    restartGame,

    // Cell information.
    isGivenCell,
  };
}
