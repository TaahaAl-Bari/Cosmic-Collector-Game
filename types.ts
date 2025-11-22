
import React from 'react';

export type GameState = 'MENU' | 'PLAYING' | 'LEVEL_TRANSITION' | 'GAME_OVER';

export type AbilityType = 'NONE' | 'SHIELD' | 'SPEED_BOOST' | 'MAGNET' | 'SHRINK';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Entity {
  id: number;
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  type: 'collectible' | 'obstacle';
  color: string;
}

export interface LevelConfig {
  level: number;
  scoreToAdvance: number;
  numCollectibles: number;
  numObstacles: number;
  obstacleSpeed: number;
}

export interface Avatar {
  id: string;
  name: string;
  component: React.FC<any>;
}

export interface Ability {
  id: AbilityType;
  name: string;
  description: string;
}
