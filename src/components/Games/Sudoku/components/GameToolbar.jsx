import "../Sudoku.css";

export default function GameToolbar({
    isNoteMode,
    onToggleNoteMode,
    onErase,
    onRestart,
    isComplete
}) {
    return (
        <div className='gameToolbar'>
            <button
                type="button"
                className={[
                    'toolbarButton',
                    isNoteMode && 'activeToolbarButton'
                ].filter(Boolean).join(" ")}
                onClick={onToggleNoteMode}
                disabled={isComplete}
                aria-pressed={isNoteMode}
            >
                Notes
            </button>

            <button
                type="button"
                className='toolbarButton'
                onClick={onErase}
                disabled={isComplete}
            >
                Erase
            </button>

            <button
                type="button"
                className='toolbarButton'
                onClick={onRestart}
            >
                Restart
            </button>
        </div>
    );
}
