
import React, { useEffect, useRef, useState } from 'react';
import { AbilityType, Entity, Position } from '../types';
import { 
  GAME_WIDTH, 
  GAME_HEIGHT, 
  PLAYER_SIZE, 
  PLAYER_SPEED, 
  COLLECTIBLE_SIZE, 
  OBSTACLE_MIN_SIZE,
  OBSTACLE_MAX_SIZE,
  MAGNET_RANGE, 
  MAGNET_STRENGTH, 
  LEVEL_CONFIGS,
  AVATARS 
} from '../constants';
import HUD from './HUD';

interface GameScreenProps {
  level: number;
  currentScore: number;
  selectedAvatarId: string;
  selectedAbilityId: AbilityType;
  onGameOver: (score: number) => void;
  onLevelComplete: (score: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({
  level,
  currentScore,
  selectedAvatarId,
  selectedAbilityId,
  onGameOver,
  onLevelComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(currentScore);
  const [shieldActive, setShieldActive] = useState(selectedAbilityId === 'SHIELD');
  
  // Game State Refs (mutable for performance in loop)
  const gameState = useRef({
    player: { x: GAME_WIDTH / 2, y: GAME_HEIGHT / 2, vx: 0, vy: 0, angle: 0 },
    keys: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, w: false, a: false, s: false, d: false } as Record<string, boolean>,
    entities: [] as Entity[],
    score: currentScore,
    levelConfig: LEVEL_CONFIGS.find(c => c.level === level) || LEVEL_CONFIGS[0],
    isRunning: true,
    lastTime: 0,
    shield: selectedAbilityId === 'SHIELD'
  });

  // Helper to create entities
  const spawnEntity = (type: 'collectible' | 'obstacle', config: any): Entity => {
    const size = type === 'collectible' 
      ? COLLECTIBLE_SIZE 
      : Math.random() * (OBSTACLE_MAX_SIZE - OBSTACLE_MIN_SIZE) + OBSTACLE_MIN_SIZE;
    
    // Spawn logic: mostly from edges
    let x, y, vx, vy;
    const speed = type === 'obstacle' ? config.obstacleSpeed * (Math.random() * 0.5 + 0.8) : 1;

    if (Math.random() < 0.5) {
      // Spawn from Left/Right
      x = Math.random() < 0.5 ? -50 : GAME_WIDTH + 50;
      y = Math.random() * GAME_HEIGHT;
      vx = (x < 0 ? 1 : -1) * speed;
      vy = (Math.random() - 0.5) * speed;
    } else {
      // Spawn from Top/Bottom
      x = Math.random() * GAME_WIDTH;
      y = Math.random() < 0.5 ? -50 : GAME_HEIGHT + 50;
      vx = (Math.random() - 0.5) * speed;
      vy = (y < 0 ? 1 : -1) * speed;
    }

    return {
      id: Math.random(),
      x,
      y,
      radius: size / 2,
      vx,
      vy,
      type,
      color: type === 'collectible' ? '#ffd700' : '#888888'
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Setup Inputs
    const handleKeyDown = (e: KeyboardEvent) => { gameState.current.keys[e.key] = true; };
    const handleKeyUp = (e: KeyboardEvent) => { gameState.current.keys[e.key] = false; };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Initial Spawns
    const { levelConfig } = gameState.current;
    for (let i = 0; i < levelConfig.numCollectibles; i++) {
      gameState.current.entities.push(spawnEntity('collectible', levelConfig));
    }
    for (let i = 0; i < levelConfig.numObstacles; i++) {
      gameState.current.entities.push(spawnEntity('obstacle', levelConfig));
    }

    let animationFrameId: number;

    const gameLoop = (timestamp: number) => {
      if (!gameState.current.isRunning) return;
      
      const dt = 1; // Simplified time step for consistent physics

      // --- Update Player ---
      const playerSpeed = selectedAbilityId === 'SPEED_BOOST' ? PLAYER_SPEED * 1.5 : PLAYER_SPEED;
      const { keys, player } = gameState.current;
      
      if (keys.ArrowUp || keys.w) player.y -= playerSpeed;
      if (keys.ArrowDown || keys.s) player.y += playerSpeed;
      if (keys.ArrowLeft || keys.a) player.x -= playerSpeed;
      if (keys.ArrowRight || keys.d) player.x += playerSpeed;

      // Calculate player rotation based on movement
      if (keys.ArrowRight || keys.d) player.angle = 90;
      else if (keys.ArrowLeft || keys.a) player.angle = -90;
      else if (keys.ArrowUp || keys.w) player.angle = 0;
      else if (keys.ArrowDown || keys.s) player.angle = 180;
      
      // Diagonals
      if ((keys.ArrowUp || keys.w) && (keys.ArrowRight || keys.d)) player.angle = 45;
      if ((keys.ArrowUp || keys.w) && (keys.ArrowLeft || keys.a)) player.angle = -45;
      if ((keys.ArrowDown || keys.s) && (keys.ArrowRight || keys.d)) player.angle = 135;
      if ((keys.ArrowDown || keys.s) && (keys.ArrowLeft || keys.a)) player.angle = -135;

      // Clamp to screen
      const playerRadius = selectedAbilityId === 'SHRINK' ? (PLAYER_SIZE * 0.75) / 2 : PLAYER_SIZE / 2;
      player.x = Math.max(playerRadius, Math.min(GAME_WIDTH - playerRadius, player.x));
      player.y = Math.max(playerRadius, Math.min(GAME_HEIGHT - playerRadius, player.y));


      // --- Update Entities ---
      gameState.current.entities.forEach(entity => {
        // Magnet Ability Logic
        if (selectedAbilityId === 'MAGNET' && entity.type === 'collectible') {
          const dx = player.x - entity.x;
          const dy = player.y - entity.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAGNET_RANGE) {
            entity.vx += (dx / dist) * MAGNET_STRENGTH * 0.1;
            entity.vy += (dy / dist) * MAGNET_STRENGTH * 0.1;
          }
        }

        entity.x += entity.vx;
        entity.y += entity.vy;

        // Wrap around or Respawn if too far
        if (entity.x < -100 || entity.x > GAME_WIDTH + 100 || entity.y < -100 || entity.y > GAME_HEIGHT + 100) {
            // Respawn
             Object.assign(entity, spawnEntity(entity.type, gameState.current.levelConfig));
        }
      });

      // --- Collision Detection ---
      for (let i = gameState.current.entities.length - 1; i >= 0; i--) {
        const entity = gameState.current.entities[i];
        const dx = player.x - entity.x;
        const dy = player.y - entity.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < playerRadius + entity.radius) {
          if (entity.type === 'collectible') {
            // Collected
            gameState.current.score += 10;
            setScore(gameState.current.score);
            // Respawn
            Object.assign(entity, spawnEntity('collectible', gameState.current.levelConfig));
            
            // Check level progress
            if (gameState.current.score >= gameState.current.levelConfig.scoreToAdvance) {
              gameState.current.isRunning = false;
              onLevelComplete(gameState.current.score);
              return;
            }
          } else if (entity.type === 'obstacle') {
             // Hit Obstacle
             if (gameState.current.shield) {
               // Use Shield
               gameState.current.shield = false;
               setShieldActive(false);
               // Bounce obstacle away
               entity.vx *= -1;
               entity.vy *= -1;
               // Add temp invulnerability visual effect or push entity away
               entity.x += (entity.x - player.x) * 2; 
               entity.y += (entity.y - player.y) * 2;
             } else {
               // Game Over
               gameState.current.isRunning = false;
               onGameOver(gameState.current.score);
               return;
             }
          }
        }
      }

      // --- Render ---
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Draw Player
      ctx.save();
      ctx.translate(player.x, player.y);
      
      // Draw Shield Aura
      if (gameState.current.shield) {
        ctx.beginPath();
        ctx.arc(0, 0, playerRadius + 8, 0, Math.PI * 2);
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ffff';
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Rotate ship slightly based on movement direction if we want, 
      // but for now let's just draw the chosen avatar shape manually or simplified
      // Since we can't easily render React components inside canvas 2d context without serialization,
      // we will draw simplified shapes representing the avatars.
      
      ctx.rotate((player.angle * Math.PI) / 180);
      
      const playerColor = selectedAvatarId === 'fighter' ? '#ff5733' : selectedAvatarId === 'interceptor' ? '#33ff57' : '#00ffff';
      
      // Simple ship shape
      ctx.beginPath();
      ctx.moveTo(0, -playerRadius);
      ctx.lineTo(playerRadius, playerRadius);
      ctx.lineTo(0, playerRadius * 0.7);
      ctx.lineTo(-playerRadius, playerRadius);
      ctx.closePath();
      ctx.fillStyle = playerColor;
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = playerColor;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Draw Entities
      gameState.current.entities.forEach(entity => {
        ctx.save();
        ctx.translate(entity.x, entity.y);
        
        if (entity.type === 'collectible') {
            // Star shape
            ctx.beginPath();
            const spikes = 5;
            const outerRadius = entity.radius;
            const innerRadius = entity.radius / 2;
            for (let i = 0; i < spikes * 2; i++) {
                const r = i % 2 === 0 ? outerRadius : innerRadius;
                const a = (Math.PI * i) / spikes;
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
            }
            ctx.closePath();
            ctx.fillStyle = '#ffd700';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffd700';
            ctx.fill();
        } else {
            // Asteroid shape (rough circle)
            ctx.beginPath();
            ctx.arc(0, 0, entity.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#555';
            ctx.shadowBlur = 0;
            ctx.fill();
            
            // Craters
            ctx.fillStyle = '#444';
            ctx.beginPath();
            ctx.arc(entity.radius * 0.3, -entity.radius * 0.3, entity.radius * 0.2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [level, selectedAvatarId, selectedAbilityId, onGameOver, onLevelComplete]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <HUD 
        score={score} 
        level={level} 
        ability={selectedAbilityId} 
        shieldActive={shieldActive} 
      />
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="bg-black/50 border-2 border-cyan-500/50 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.2)] max-w-full max-h-full"
        style={{ aspectRatio: `${GAME_WIDTH}/${GAME_HEIGHT}` }}
      />
      <div className="absolute bottom-4 text-gray-400 text-sm pointer-events-none">
        Use Arrow Keys or WASD to Move
      </div>
    </div>
  );
};

export default GameScreen;
