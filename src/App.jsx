import { useState } from 'react'
import './App.css'
import Board from './components/Board'

// Function to check for a winner
function checkWinner(board) {
  // All possible winning combinations
  const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6], // Diagonal top-right to bottom-left
  ]

  // Check each winning combination
  for (let combination of winningCombinations) {
    const [a, b, c] = combination
    // If all three positions have the same non-null value, we have a winner
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningSquares: combination } // Return winner and winning squares
    }
  }

  return null // No winner yet
}

function App() {
  // Game state: array of 9 elements (null, "X", or "O")
  const [board, setBoard] = useState(Array(9).fill(null))
  // Current player state
  const [currentPlayer, setCurrentPlayer] = useState("X")
  // Winner state
  const [winner, setWinner] = useState(null)
  // Winning squares state
  const [winningSquares, setWinningSquares] = useState([])

  // Handle square click
  const handleSquareClick = (index) => {
    // Prevent moves if game is over or square is occupied
    if (winner || board[index]) {
      return
    }

    // Create a copy of the board
    const newBoard = [...board]
    // Place current player's symbol
    newBoard[index] = currentPlayer
    // Update board state
    setBoard(newBoard)

    // Check for winner after move
    const result = checkWinner(newBoard)
    if (result) {
      setWinner(result.winner)
      setWinningSquares(result.winningSquares)
      return
    }

    // Check for draw (all squares filled, no winner)
    const isDraw = newBoard.every(square => square !== null)
    if (isDraw) {
      setWinner("Draw")
      return
    }

    // Switch turns
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
  }

  // Reset game function
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer("X")
    setWinner(null)
    setWinningSquares([])
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <div className="game-info">
        {winner === "Draw" ? (
          <p className="draw-message">🤝 It's a Draw! 🤝</p>
        ) : winner ? (
          <p className="winner-message">🎉 Player {winner} Wins! 🎉</p>
        ) : (
          <p>Current Player: <span className="player-indicator">{currentPlayer}</span></p>
        )}
      </div>
      <Board board={board} onSquareClick={handleSquareClick} winningSquares={winningSquares} />
      <button className="reset-button" onClick={resetGame}>Reset Game</button>
    </div>
  )
}

export default App
