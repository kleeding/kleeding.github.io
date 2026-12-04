import { useCallback, useEffect, useRef, useState } from "react";
import { getTimeBucket } from "../../Games/shared/utils/getTimeBucket";
import { createSeed } from "../../Games/shared/utils/createSeed";
import { generatePuzzle } from "../generator/generatePuzzle";
import { loadAppState, saveAppState } from "../storage/appStorage";
import { validateStoredData } from "../storage/validateStoredData";

export function usePuzzle(config = null) {
  const [status, setStatus] = useState("loading");
  const [appState, setAppState] = useState(null);
  const [error, setError] = useState(null);
  const [persistenceError, setPersistenceError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const appStateRef = useRef(null);

  const updateAppState = useCallback((updater) => {
    const previousState = appStateRef.current;

    if (!previousState) return false;

    try {
      const nextState =
        typeof updater === "function" ? updater(previousState) : updater;

      const validState = validateStoredData(config, nextState);

      if (!validState || !validState.currentGame) {
        throw new Error("Invalid application state.");
      }

      const safeNextState = validState.currentGame;

      appStateRef.current = safeNextState;
      setAppState(safeNextState);

      try {
        saveAppState(config, safeNextState);

        setPersistenceError(null);

        return true;
      } catch (storageError) {
        setPersistenceError(storageError.message);

        return false;
      }
    } catch (updateError) {
      console.error("Unable to update Sudoku state:", updateError);

      return false;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const timeoutId = setTimeout(async () => {
      setStatus("loading");
      setError(null);
      setPersistenceError(null);

      try {
        const timeBucket = getTimeBucket();
        const stored = loadAppState(config);

        if (stored.warning) {
          setPersistenceError(stored.warning);
        }

        const storedGame = stored?.currentGame;

        if (storedGame && storedGame.timeBucket === timeBucket) {
          if (cancelled) {
            return;
          }

          appStateRef.current = storedGame;
          setAppState(storedGame);
          setStatus("ready");

          return;
        }

        const seed = await createSeed(timeBucket);

        if (cancelled) {
          return;
        }

        const generated = generatePuzzle(config, timeBucket, seed);

        if (cancelled) {
          return;
        }

        const newGame = createInitialGame(config, generated);

        appStateRef.current = newGame;
        setAppState(newGame);

        try {
          saveAppState(config, newGame, config.name);

          setPersistenceError(null);
        } catch (storageError) {
          setPersistenceError(storageError.message);
        }

        setStatus("ready");
      } catch (initialisationError) {
        if (cancelled) {
          return;
        }

        console.error("Unable to initialise Sudoku:", initialisationError);

        setError(
          initialisationError.message ||
            "Something went wrong whilst loading Sudoku.",
        );

        setStatus("error");
      }
    }, 0);

    return () => {
      cancelled = true;

      clearTimeout(timeoutId);
    };
  }, [retryCount, config]);

  const retry = useCallback(() => {
    appStateRef.current = null;
    setAppState(null);
    setError(null);
    setPersistenceError(null);
    setStatus("loading");
    setRetryCount((count) => count + 1);
  }, []);

  return {
    status,
    currentGame: appState,
    error,
    persistenceError,
    updateAppState,
    retry,
  };
}

function createInitialGame(config, generated) {
  const initialBoard = generated.puzzle.map((row) => [...row]);

  return {
    timeBucket: generated.timeBucket,
    seed: generated.seed,
    puzzle: generated.puzzle.map((row) => [...row]),
    solution: generated.solution.map((row) => [...row]),
    board: initialBoard,
    notes: createEmptyNotes(config),
    completed: false,
  };
}

function createEmptyNotes(config) {
  return Array.from({ length: config.grid_size }, () =>
    Array.from({ length: config.grid_size }, () => []),
  );
}
