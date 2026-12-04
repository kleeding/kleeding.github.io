import SudokuCell from "./SudokuCell";
import { areInSameBox } from "../utils/getConflictingCells";

import "../Sudoku.css";

export default function SudokuBoard({
    config,
    board,
    puzzle,
    notes,
    selectedCell,
    conflicts,
    selectCell
}) {
    const selectedValue = selectedCell
        ? board[selectedCell.row][selectedCell.col]
        : 0;

    return (
        <div
            className='board'
            role="group"
            aria-label="Sudoku puzzle board"
            style={{ "--grid-size": config.grid_size }}
        >
            {Array.from({ length: config.grid_size }, (_, row) => (
                Array.from({ length: config.grid_size }, (_, col) => {
                    const value = board[row][col];

                    const isSelected =
                        selectedCell?.row === row &&
                        selectedCell?.col === col;

                    const isInSelectedRow =
                        selectedCell?.row === row;

                    const isInSelectedColumn =
                        selectedCell?.col === col;

                    const isInSelectedBox =
                        selectedCell &&
                        areInSameBox(
                            config,
                            selectedCell.row,
                            selectedCell.col,
                            row,
                            col
                        );

                    const isHighlighted =
                        Boolean(
                            selectedCell &&
                            (
                                isInSelectedRow ||
                                isInSelectedColumn ||
                                isInSelectedBox
                            )
                        );

                    const isSameNumber =
                        selectedValue !== 0 &&
                        value === selectedValue &&
                        !isSelected;

                    const hasConflict =
                        conflicts.has(`${row}-${col}`);

                    const isGiven =
                        puzzle[row][col] !== config.empty_cell;

                    return (
                        <SudokuCell
                            config={config}
                            key={`${row}-${col}`}
                            row={row}
                            col={col}
                            value={value}
                            notes={notes[row][col]}
                            isGiven={isGiven}
                            isSelected={isSelected}
                            isHighlighted={isHighlighted}
                            isSameNumber={isSameNumber}
                            hasConflict={hasConflict}
                            onClick={selectCell}
                        />
                    );
                })
            ))}
        </div>
    );
}
