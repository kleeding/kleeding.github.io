import { getConfig } from './generator/configs';
import { usePuzzle } from './hooks/usePuzzle';
import { useGame } from "./hooks/useGame";
import { useKeyboardInput } from "./hooks/useKeyboardInput";

import SudokuLoading from "./components/SudokuLoading";
import SudokuError from "./components/SudokuError";
import SudokuBoard from "./components/SudokuBoard";
import NumberPad from "./components/NumberPad";
import GameToolbar from "./components/GameToolbar";
import CompletionDialog from "./components/CompletionDialog"

import './Sudoku.css'

function Sudoku({config} = null) {

    const GAME_CONFIG = getConfig(config);

    const {
        status,
        currentGame,
        error,
        retry,
        updateAppState
    } = usePuzzle(GAME_CONFIG);

    const sudoku = useGame({
        initialGame: currentGame,
        onPersist: updateAppState,
        config: GAME_CONFIG
    });

    useKeyboardInput({
        config: GAME_CONFIG,
        selectedCell: sudoku.selectedCell,
        selectCell: sudoku.selectCell,
        enterValue: sudoku.enterValue,
        eraseCell: sudoku.eraseCell,
        toggleNoteMode: sudoku.toggleNoteMode,
        enabled:
            status === "ready" &&
            sudoku.status === "ready" &&
            !sudoku.isComplete
    });
    
    if (status === "loading" || sudoku.status === "loading") {
        return (
            <SudokuLoading />
        );
    }
    
    if (status === "error") {
        return (
            <SudokuError
                message={error}
                onRetry={retry}
            />
        );
    }

    if (sudoku.status !== "ready") {
        return null;
    }

    return (
        <main className='sudokuContainer'>

            <SudokuBoard
                config={GAME_CONFIG}
                board={sudoku.board}
                puzzle={sudoku.puzzle}
                notes={sudoku.notes}
                selectedCell={sudoku.selectedCell}
                conflicts={sudoku.conflicts}
                selectCell={sudoku.selectCell}
            />

            <div className='gameControls'>
                <GameToolbar
                    isNoteMode={sudoku.isNoteMode}
                    onToggleNoteMode={sudoku.toggleNoteMode}
                    onErase={sudoku.eraseCell}
                    onRestart={sudoku.restartGame}
                    isComplete={sudoku.isComplete}
                />

                <NumberPad
                    config={GAME_CONFIG}
                    onNumberClick={sudoku.enterValue}
                    disabled={
                        sudoku.isComplete ||
                        !sudoku.selectedCell
                    }
                    numberCounts={sudoku.numberCounts}
                />
            </div>

            {sudoku.isNoteMode && (
                <p className='noteModeMessage'>
                    Notes mode is enabled. Select numbers
                    to add or remove pencil notes.
                </p>
            )}

            {sudoku.isComplete && (
                <CompletionDialog
                    onRestart={sudoku.restartGame}
                />
            )}
        </main>
    );
}

export default Sudoku