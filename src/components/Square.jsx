// Square component - represents a single cell in the Tic Tac Toe board
function Square({ value, onClick, isWinning }) {
    return (
        <button
            className={`square ${isWinning ? 'winning' : ''}`}
            onClick={onClick}
        >
            {value}
        </button>
    )
}

export default Square
