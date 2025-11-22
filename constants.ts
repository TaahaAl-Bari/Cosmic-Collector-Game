import type { LevelConfig, Avatar, Ability } from './types';
import { DefaultAvatar, FighterAvatar, InterceptorAvatar } from './components/avatars';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const PLAYER_SIZE = 40;
export const PLAYER_SPEED = 5;

export const COLLECTIBLE_SIZE = 25;
export const OBSTACLE_MIN_SIZE = 20;
export const OBSTACLE_MAX_SIZE = 60;

export const MAGNET_RANGE = 150;
export const MAGNET_STRENGTH = 2;

export const AVATARS: Avatar[] = [
  { id: 'default', name: 'Orion', component: DefaultAvatar },
  { id: 'fighter', name: 'Viper', component: FighterAvatar },
  { id: 'interceptor', name: 'Wraith', component: InterceptorAvatar },
];

export const ABILITIES: Ability[] = [
  { id: 'NONE', name: 'None', description: 'Standard ship, no special abilities.' },
  { id: 'SHIELD', name: 'Shield', description: 'Survive one hit from an asteroid.' },
  { id: 'SPEED_BOOST', name: 'Speed Boost', description: 'Move 50% faster across the screen.' },
  { id: 'MAGNET', name: 'Collector Field', description: 'Pulls nearby star fragments towards you.' },
  { id: 'SHRINK', name: 'Shrink Ray', description: 'Your ship is 25% smaller, making it easier to dodge.' },
];

export const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1, scoreToAdvance: 50, numCollectibles: 5, numObstacles: 3, obstacleSpeed: 1 },
  { level: 2, scoreToAdvance: 150, numCollectibles: 7, numObstacles: 5, obstacleSpeed: 1.5 },
  { level: 3, scoreToAdvance: 300, numCollectibles: 10, numObstacles: 8, obstacleSpeed: 2 },
  { level: 4, scoreToAdvance: 500, numCollectibles: 10, numObstacles: 12, obstacleSpeed: 2.5 },
  { level: 5, scoreToAdvance: 750, numCollectibles: 12, numObstacles: 15, obstacleSpeed: 3 },
];
