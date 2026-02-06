import Square from './Square'

// Board component - renders a 3x3 grid of squares
function Board({ board, onSquareClick, winningSquares }) {
    return (
        <div className="board">
            {board.map((value, index) => (
                <Square
                    key={index}
                    value={value}
                    onClick={() => onSquareClick(index)}
                    isWinning={winningSquares.includes(index)}
                />
            ))}
        </div>
    )
}

export default Board
