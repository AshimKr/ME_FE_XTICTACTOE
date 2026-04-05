import { useState } from "react";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draws: 0,
  });
  const [winner, setWinner] = useState(null);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (newBoard) => {
    for (let combo of winningCombinations) {
      const [a, b, c] = combo;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }
    return newBoard.includes(null) ? null : "draw";
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if (result) {
      setWinner(result);
      if (result === "draw") {
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      } else {
        setScores((prev) => ({
          ...prev,
          [result]: prev[result] + 1,
        }));
      }
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const restartRound = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
  };

  const resetAll = () => {
    restartRound();
    setScores({ X: 0, O: 0, draws: 0 });
  };

  return (
    <div className="app">
      <h1>Tic-Tac-Toe</h1>

      <div className="scores">
        <span>X: {scores.X}</span>
        <span>Draws: {scores.draws}</span>
        <span>O: {scores.O}</span>
      </div>

      <p>
        {winner
          ? winner === "draw"
            ? "It's a Draw!"
            : `Winner: ${winner}`
          : `Turn: ${isXTurn ? "X" : "O"}`}
      </p>

      <div className="board">
        {board.map((cell, i) => (
          <button key={i} onClick={() => handleClick(i)} className="cell">
            {cell}
          </button>
        ))}
      </div>

      <div className="actions">
        <button onClick={restartRound}>Restart Round</button>
        <button onClick={resetAll}>Reset All</button>
      </div>
    </div>
  );
}