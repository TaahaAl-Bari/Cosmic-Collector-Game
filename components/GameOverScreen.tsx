
import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
  onMenu: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart, onMenu }) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-500">
      <h1 className="text-6xl font-bold text-red-500 mb-2 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)]">
        GAME OVER
      </h1>
      <div className="text-2xl text-gray-300 mb-8">
        Final Score: <span className="text-white font-bold">{score}</span>
      </div>
      
      <div className="flex gap-6">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-green-900/50"
        >
          Play Again
        </button>
        <button
          onClick={onMenu}
          className="px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-lg transition-all hover:scale-105 border border-gray-500"
        >
          Main Menu
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;
