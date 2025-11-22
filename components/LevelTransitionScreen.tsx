import React from 'react';

interface LevelTransitionScreenProps {
  level: number;
  score: number;
}

const LevelTransitionScreen: React.FC<LevelTransitionScreenProps> = ({ level, score }) => {
  return (
    <div className="w-full h-full bg-black bg-opacity-70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8 border-2 border-green-500 shadow-lg shadow-green-500/50 animate-pulse">
      <h1 className="text-5xl font-bold mb-4 text-green-300" style={{ textShadow: '0 0 10px #0f0, 0 0 20px #0f0' }}>
        Level Complete!
      </h1>
      <p className="text-3xl text-gray-300 mb-8">
        Get ready for Level {level}
      </p>
      <p className="text-2xl text-yellow-300">
        Current Score: {score}
      </p>
    </div>
  );
};

export default LevelTransitionScreen;
