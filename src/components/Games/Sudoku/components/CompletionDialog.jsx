import "../Sudoku.css";

export default function CompletionDialog({
    onRestart
}) {
    return (
        <div className='dialogBackdrop'>
            <section
                className='completionDialog'
                role="dialog"
                aria-modal="true"
                aria-labelledby="completion-title"
            >
                <h2 id="completion-title">
                    Sudoku completed!
                </h2>

                <p>
                    Congratulations! You've correctly completed
                    today's puzzle.
                </p>

                <button
                    type="button"
                    className='primaryButton'
                    onClick={onRestart}
                >
                    Play again
                </button>
            </section>
        </div>
    );
}
