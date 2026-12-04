import "../Sudoku.css";

export default function NumberPad({
    config,
    onNumberClick,
    disabled = false,
    numberCounts = {}
}) {
    return (
        <div className='numberPad' 
            style={{ "--grid-size": config.grid_size }}>
            {Array.from({ length: config.grid_size }, (_, index) => {
                const number = index + 1;

                return (
                    <button
                        key={number}
                        type="button"
                        className='numberButton'
                        onClick={() => onNumberClick(number)}
                        disabled={disabled}
                        aria-label={`Enter ${number}`}
                    >
                        <span>{number}</span>

                        <span className='numberCount'>
                            {numberCounts[number] ?? 0}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}
