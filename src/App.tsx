import { useState, useCallback } from 'react';
import './App.css';

type GridCell = number | '?' | '';
type GameGrid = GridCell[];

interface GameState {
  grid: GameGrid;
  answerIndex: number;
  correctAnswer: number;
}

// 対角マスを取得する関数
const getDiagonalIndex = (index: number): number | null => {
  const diagonalMap: { [key: number]: number } = {
    0: 8,
    2: 6,
    6: 2,
    8: 0, // 隅の対角
    1: 7,
    3: 5,
    5: 3,
    7: 1, // 辺の対角
  };
  return diagonalMap[index] ?? null;
};

const generateMagicSquareProblem = (): {
  grid: GameGrid;
  answerIndex: number;
  correctAnswer: number;
} => {
  // 魔方陣の基本パターン（3x3）
  const magicSquares = [
    [2, 7, 6, 9, 5, 1, 4, 3, 8], // 基本形
    [6, 7, 2, 1, 5, 9, 8, 3, 4], // 90度回転
    [8, 3, 4, 1, 5, 9, 6, 7, 2], // 180度回転
    [4, 3, 8, 9, 5, 1, 2, 7, 6], // 270度回転
    [2, 9, 4, 7, 5, 3, 6, 1, 8], // 垂直反転
    [4, 9, 2, 3, 5, 7, 8, 1, 6], // 水平反転
    [6, 1, 8, 7, 5, 3, 2, 9, 4], // 対角反転1
    [8, 1, 6, 3, 5, 7, 4, 9, 2], // 対角反転2
  ];

  const selectedSquare = magicSquares[Math.floor(Math.random() * magicSquares.length)];

  // 中央マス（位置4）を除外し、互いに対角にならないよう3つの位置を選択
  let availablePositions = [0, 1, 2, 3, 5, 6, 7, 8]; // 4を除外
  const answerIndex = availablePositions[Math.floor(Math.random() * availablePositions.length)];
  availablePositions = availablePositions.filter((i) => i !== answerIndex && i !== getDiagonalIndex(answerIndex));
  const correctAnswer = selectedSquare[answerIndex];
  const firstSelectedCell =
    availablePositions[Math.floor(Math.random() * availablePositions.length)];
  availablePositions = availablePositions.filter(
    (i) => i !== firstSelectedCell && i !== getDiagonalIndex(firstSelectedCell)
  );
  const secondSelectedCell =
    availablePositions[Math.floor(Math.random() * availablePositions.length)];
  console.log(answerIndex, firstSelectedCell, secondSelectedCell);

  // グリッドを空白で初期化
  const grid: GameGrid = Array(9).fill('');

  // ?を配置
  grid[answerIndex] = '?';
  grid[firstSelectedCell] = selectedSquare[firstSelectedCell];
  grid[secondSelectedCell] = selectedSquare[secondSelectedCell];

  return { grid, answerIndex, correctAnswer };
};

function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const problem = generateMagicSquareProblem();
    return {
      grid: problem.grid,
      answerIndex: problem.answerIndex,
      correctAnswer: problem.correctAnswer,
    };
  });

  const handleNumberClick = useCallback(
    (number: number) => {
      if (number === gameState.correctAnswer) {
        // 正解 - 次の問題を生成
        const problem = generateMagicSquareProblem();
        setGameState({
          grid: problem.grid,
          answerIndex: problem.answerIndex,
          correctAnswer: problem.correctAnswer,
        });
      }
    },
    [gameState.correctAnswer]
  );

  return (
    <div className="app">
      <main className="game-main">
        <div className="game-area">
          <div className="grid-container">
            <div className="grid">
              {gameState.grid.map((cell, index) => (
                <div
                  key={index}
                  className={`cell ${cell === '?' ? 'question' : cell === '' ? 'empty' : ''}`}
                  data-index={index}
                >
                  {cell}
                </div>
              ))}
            </div>
          </div>

          <div className="buttons-container">
            <div className="number-buttons">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
                <button
                  key={number}
                  className="number-btn"
                  onClick={() => handleNumberClick(number)}
                  data-number={number}
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
