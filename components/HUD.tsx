
import React from 'react';
import { AbilityType } from '../types';
import { ABILITIES } from '../constants';

interface HUDProps {
  score: number;
  level: number;
  ability: AbilityType;
  shieldActive: boolean;
}

const HUD: React.FC<HUDProps> = ({ score, level, ability, shieldActive }) => {
  const abilityName = ABILITIES.find(a => a.id === ability)?.name || 'None';

  return (
    <div className="absolute top-4 left-0 w-full px-8 flex justify-between items-start pointer-events-none z-20">
      <div className="flex flex-col">
        <div className="text-cyan-400 text-sm uppercase tracking-widest">Score</div>
        <div className="text-3xl font-bold text-white drop-shadow-[0_0_5px_#00ffff]">{score}</div>
      </div>

      <div className="flex flex-col items-center">
         <div className="text-green-400 text-sm uppercase tracking-widest">Level</div>
         <div className="text-3xl font-bold text-white">{level}</div>
      </div>

      <div className="flex flex-col items-end">
        <div className="text-purple-400 text-sm uppercase tracking-widest">Ability</div>
        <div className="flex items-center gap-2">
          <div className={`text-xl font-bold ${shieldActive ? 'text-white' : ability === 'SHIELD' ? 'text-gray-500' : 'text-white'}`}>
            {abilityName}
          </div>
          {ability === 'SHIELD' && (
            <div className={`w-3 h-3 rounded-full ${shieldActive ? 'bg-cyan-400 shadow-[0_0_8px_#00ffff]' : 'bg-red-500'}`} />
          )}
        </div>
      </div>
    </div>
  );
};

export default HUD;
