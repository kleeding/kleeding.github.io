import "../Sudoku.css";

export default function SudokuCell({
    config,
    row,
    col,
    value,
    notes = [],
    isGiven,
    isSelected,
    isHighlighted,
    isSameNumber,
    hasConflict,
    onClick
}) {
    const classNames = [
        'cell',

        isGiven && 'givenCell',
        isSelected && 'selectedCell',
        isHighlighted && 'highlightedCell',
        isSameNumber && 'sameNumberCell',
        hasConflict && 'conflictCell',

        // Separate the 3x3 boxes visually.
        Array.from({length: config.box_cols - 1}, (_,i)=> (i + 1) * (config.grid_size / config.box_cols) - 1).includes(col) && 'boxRight',
        Array.from({length: config.box_rows - 1}, (_,i)=> (i + 1) * (config.grid_size / config.box_rows) -1 ).includes(row) && 'boxBottom',
    ].filter(Boolean).join(" ");

    const accessibleValue = value === 0
        ? "empty"
        : `contains ${value}`;

    return (
        <button
            type="button"
            className={classNames}
            onClick={() => onClick(row, col)}
            aria-label={`Row ${row + 1}, column ${col + 1}, ${accessibleValue}${isGiven ? ", original clue" : ""}${hasConflict ? ", conflicting value" : ""}`}
            aria-pressed={isSelected}
            tabIndex={isSelected || (!isSelected && row === 0 && col === 0) ? 0 : -1}
        >
            {value !== 0 ? (
                <span className='cellValue'>
                    {value}
                </span>
            ) : (
                <span className='notesGrid'
            style={{ "--row-size": config.grid_size/config.box_rows, "--col-size": config.grid_size/config.box_cols }}>
                    {Array.from({ length: config.grid_size }, (_, index) => {
                        const number = index + 1;

                        return (
                            <span
                                key={number}
                                className='note'
                            >
                                {notes.includes(number) ? number : ""}
                            </span>
                        );
                    })}
                </span>
            )}
        </button>
    );
}
