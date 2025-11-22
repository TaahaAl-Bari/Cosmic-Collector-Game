
import React from 'react';
import { AVATARS, ABILITIES } from '../constants';
import { AbilityType } from '../types';

interface StartMenuProps {
  onStart: () => void;
  selectedAvatar: string;
  onSelectAvatar: (id: string) => void;
  selectedAbility: AbilityType;
  onSelectAbility: (id: AbilityType) => void;
}

const StartMenu: React.FC<StartMenuProps> = ({
  onStart,
  selectedAvatar,
  onSelectAvatar,
  selectedAbility,
  onSelectAbility,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 z-10 relative overflow-y-auto">
      <h1 className="text-5xl md:text-7xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 filter drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">
        COSMIC COLLECTOR
      </h1>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
        {/* Avatar Selection */}
        <div className="flex-1 bg-black/40 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm">
          <h2 className="text-2xl mb-4 text-cyan-300 border-b border-cyan-500/30 pb-2">Select Ship</h2>
          <div className="grid grid-cols-1 gap-4">
            {AVATARS.map((avatar) => (
              <button
                key={avatar.id}
                onClick={() => onSelectAvatar(avatar.id)}
                className={`flex items-center p-4 rounded-lg border transition-all duration-200 ${
                  selectedAvatar === avatar.id
                    ? 'bg-cyan-900/40 border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                    : 'bg-gray-900/40 border-gray-700 hover:border-cyan-700'
                }`}
              >
                <div className="w-12 h-12 mr-4">
                  <avatar.component />
                </div>
                <span className="text-xl font-bold tracking-wider">{avatar.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Ability Selection */}
        <div className="flex-1 bg-black/40 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
          <h2 className="text-2xl mb-4 text-purple-300 border-b border-purple-500/30 pb-2">Select Ability</h2>
          <div className="grid grid-cols-1 gap-3">
            {ABILITIES.map((ability) => (
              <button
                key={ability.id}
                onClick={() => onSelectAbility(ability.id)}
                className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                  selectedAbility === ability.id
                    ? 'bg-purple-900/40 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]'
                    : 'bg-gray-900/40 border-gray-700 hover:border-purple-700'
                }`}
              >
                <div className="font-bold text-purple-100">{ability.name}</div>
                <div className="text-xs text-gray-400 mt-1">{ability.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="mt-10 px-12 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-full text-2xl font-bold uppercase tracking-widest hover:from-cyan-500 hover:to-blue-600 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(0,255,255,0.4)]"
      >
        Launch Mission
      </button>
    </div>
  );
};

export default StartMenu;
