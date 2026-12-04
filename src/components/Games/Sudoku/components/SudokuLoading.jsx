import "../Sudoku.css";

export default function SudokuLoading() {
    return (
        <div className='loadingContainer' role="status">
            <div className='loadingSpinner' />

            <h2>Preparing your Sudoku</h2>

            <p>Generating today's puzzle...</p>
        </div>
    );
}
