import { useEffect, useRef, useState } from "react";

interface SnakeProps {
  onScoreUpdate: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame({ onScoreUpdate }: SnakeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp": if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case "ArrowDown": if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case "ArrowLeft": if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case "ArrowRight": if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameOver) return;

    const moveSnake = () => {
      const newHead = {
        x: (snake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (snake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [newHead, ...snake];
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreUpdate(newScore);
        setFood({
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        });
      } else {
        newSnake.pop();
      }
      setSnake(newSnake);
    };

    const intervalId = setInterval(moveSnake, 100);
    return () => clearInterval(intervalId);
  }, [snake, direction, food, gameOver, score, onScoreUpdate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.shadowBlur = 10;
    ctx.shadowColor = "#00f3ff";
    ctx.fillStyle = "#00f3ff";
    snake.forEach((segment, i) => {
      if (i === 0) ctx.fillStyle = "#ffffff";
      else ctx.fillStyle = "#00f3ff";
      ctx.fillRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2);
    });

    // Draw food
    ctx.shadowColor = "#ff00ff";
    ctx.fillStyle = "#ff00ff";
    ctx.fillRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4);
    
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="p-4 glass-immersive border-white/5 rounded-3xl mb-4">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="bg-black/50 rounded-2xl"
        />
      </div>
      {gameOver && (
        <div className="absolute inset-x-4 inset-y-12 bg-black/80 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center z-20">
          <h3 className="text-4xl font-black text-red-500 mb-4 tracking-tighter italic">GAME OVER</h3>
          <p className="text-white/60 mb-8 font-bold uppercase tracking-[0.3em] text-[10px]">System Integrity Failure</p>
          <button 
            onClick={resetGame}
            className="px-10 py-4 bg-white text-black font-black uppercase rounded-xl tracking-tighter hover:scale-105 transition-transform"
          >
            Restart Protocol
          </button>
        </div>
      )}
      <div className="mt-4 flex space-x-8 font-mono text-[10px] uppercase text-white/50">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-neon-cyan" />
          <span>Use Arrow Keys</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-neon-magenta" />
          <span>Eat Pink Blocks</span>
        </div>
      </div>
    </div>
  );
}
