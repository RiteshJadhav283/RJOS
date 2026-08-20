import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Icons } from '../../components/Icons';
import MobileSoftKeys from '../MobileSoftKeys';

const GRID_SIZE = 16;
const INITIAL_SNAKE = [
  { x: 8, y: 8 },
  { x: 8, y: 9 },
  { x: 8, y: 10 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function MobilePlayground({ onBack, onToggleMenu }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('rjos_snake_highscore') || '0', 10);
  });

  const dirRef = useRef(direction);
  dirRef.current = direction;

  const generateFood = useCallback((currentSnake) => {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const collision = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!collision) return newFood;
    }
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPlaying(true);
  };

  const changeDirection = (newDir) => {
    const current = dirRef.current;
    if (newDir.x !== 0 && current.x !== 0) return;
    if (newDir.y !== 0 && current.y !== 0) return;
    setDirection(newDir);
  };

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveInterval = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + dirRef.current.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + dirRef.current.y + GRID_SIZE) % GRID_SIZE,
        };

        // Self-collision
        if (prevSnake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) {
              setHighScore(nextScore);
              localStorage.setItem('rjos_snake_highscore', String(nextScore));
            }
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 160);

    return () => clearInterval(moveInterval);
  }, [isPlaying, gameOver, food, highScore, generateFood]);

  return (
    <div className="mobile-view-container">
      {/* Window Header */}
      <div className="mobile-window-header">
        <div className="mobile-header-title">
          <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
            {Icons.minesweeper}
          </div>
          <span>SNAKE.EXE</span>
        </div>
        <div className="mobile-header-controls">
          <div className="retro-btn-box close" onClick={onBack}>×</div>
        </div>
      </div>

      {/* Game Body */}
      <div className="mobile-view-body" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Scoreboard */}
        <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', padding: '4px 8px', background: '#d4d0c8', border: '1px solid #7f9db9', borderRadius: 6 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#003399' }}>Score: {score}</span>
          <span style={{ fontSize: 11, fontWeight: 800, color: '#16a34a' }}>High: {highScore}</span>
        </div>

        {/* 16x16 Game Canvas Box */}
        <div
          style={{
            width: 240,
            height: 240,
            background: '#9ebb88',
            border: '3px solid #334422',
            borderRadius: 6,
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            boxShadow: 'inset 2px 2px 8px rgba(0,0,0,0.3)',
            position: 'relative'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
            const x = idx % GRID_SIZE;
            const y = Math.floor(idx / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
            const isFoodCell = food.x === x && food.y === y;

            let cellBg = 'transparent';
            if (isHead) cellBg = '#003300';
            else if (isBody) cellBg = '#225522';
            else if (isFoodCell) cellBg = '#aa1111';

            return (
              <div
                key={idx}
                style={{
                  background: cellBg,
                  borderRadius: isFoodCell ? '50%' : isHead ? 2 : 1,
                  margin: 0.5
                }}
              />
            );
          })}

          {/* Game Over / Start Overlay */}
          {(!isPlaying || gameOver) && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0,0,0,0.65)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                borderRadius: 4
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 8, color: gameOver ? '#ff6666' : '#fff' }}>
                {gameOver ? 'GAME OVER!' : 'RETRO SNAKE'}
              </div>
              <button
                className="soft-key-btn"
                onClick={resetGame}
                style={{ background: '#28c840', color: '#000', fontWeight: 800, padding: '6px 16px' }}
                type="button"
              >
                <Play size={13} fill="#000" />
                <span>{gameOver ? 'Play Again' : 'Start Game'}</span>
              </button>
            </div>
          )}
        </div>

        {/* On-Screen Touch D-Pad */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 44px)', gridTemplateRows: 'repeat(3, 40px)', gap: 4, margin: '4px 0' }}>
          <div />
          <button
            className="soft-key-btn"
            style={{ padding: 0, justifyContent: 'center' }}
            onClick={() => changeDirection({ x: 0, y: -1 })}
            type="button"
          >
            <ChevronUp size={20} />
          </button>
          <div />

          <button
            className="soft-key-btn"
            style={{ padding: 0, justifyContent: 'center' }}
            onClick={() => changeDirection({ x: -1, y: 0 })}
            type="button"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="soft-key-btn"
            style={{ padding: 0, justifyContent: 'center', background: isPlaying ? '#ffedd5' : '#e6f0ff' }}
            onClick={() => setIsPlaying(!isPlaying)}
            type="button"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            className="soft-key-btn"
            style={{ padding: 0, justifyContent: 'center' }}
            onClick={() => changeDirection({ x: 1, y: 0 })}
            type="button"
          >
            <ChevronRight size={20} />
          </button>

          <div />
          <button
            className="soft-key-btn"
            style={{ padding: 0, justifyContent: 'center' }}
            onClick={() => changeDirection({ x: 0, y: 1 })}
            type="button"
          >
            <ChevronDown size={20} />
          </button>
          <div />
        </div>
      </div>

      <MobileSoftKeys
        leftLabel="Menu"
        rightLabel="Back"
        onLeftClick={onToggleMenu}
        onRightClick={onBack}
        onHomeClick={onBack}
      />
    </div>
  );
}
