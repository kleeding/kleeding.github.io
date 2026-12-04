
import "../Sudoku.css";

export default function SudokuError({ message, onRetry }) {
    return (
        <div className='errorContainer' role="alert">
            <h2>Unable to load this game</h2>

            <p>
                {message || "Something went wrong whilst loading the puzzle."}
            </p>

            <button
                type="button"
                className='primaryButton'
                onClick={onRetry}
            >
                Try again
            </button>
        </div>
    );
}
