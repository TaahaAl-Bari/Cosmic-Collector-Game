
import React, { useState, useEffect } from 'react';
import StartMenu from './components/StartMenu';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import LevelTransitionScreen from './components/LevelTransitionScreen';
import { GameState, AbilityType } from './types';
import { AVATARS, LEVEL_CONFIGS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(AVATARS[0].id);
  const [selectedAbilityId, setSelectedAbilityId] = useState<AbilityType>('NONE');

  const startGame = () => {
    setScore(0);
    setLevel(1);
    setGameState('PLAYING');
  };

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    setGameState('GAME_OVER');
  };

  const handleLevelComplete = (currentScore: number) => {
    setScore(currentScore);
    if (level < LEVEL_CONFIGS.length) {
      setGameState('LEVEL_TRANSITION');
      setTimeout(() => {
        setLevel((prev) => prev + 1);
        setGameState('PLAYING');
      }, 3000);
    } else {
      // Victory or endless mode logic could go here, for now, just end game or loop
      handleGameOver(currentScore);
    }
  };

  const renderScreen = () => {
    switch (gameState) {
      case 'MENU':
        return (
          <StartMenu
            onStart={startGame}
            selectedAvatar={selectedAvatarId}
            onSelectAvatar={setSelectedAvatarId}
            selectedAbility={selectedAbilityId}
            onSelectAbility={setSelectedAbilityId}
          />
        );
      case 'PLAYING':
        return (
          <GameScreen
            level={level}
            currentScore={score}
            selectedAvatarId={selectedAvatarId}
            selectedAbilityId={selectedAbilityId}
            onGameOver={handleGameOver}
            onLevelComplete={handleLevelComplete}
          />
        );
      case 'LEVEL_TRANSITION':
        return <LevelTransitionScreen level={level + 1} score={score} />;
      case 'GAME_OVER':
        return (
          <GameOverScreen
            score={score}
            onRestart={startGame}
            onMenu={() => setGameState('MENU')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-screen h-screen bg-[#0a0a1a] overflow-hidden relative font-orbitron text-white select-none">
      {/* Background stars effect */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
         {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                animationDuration: `${Math.random() * 3 + 2}s`
              }}
            />
         ))}
      </div>
      
      {renderScreen()}
    </div>
  );
};

export default App;
