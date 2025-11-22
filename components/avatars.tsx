import React from 'react';

export const DefaultAvatar: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 5px #00ffff)' }}>
      <path d="M12 2L2.5 21.5h19L12 2z" fill="#00ffff" stroke="#ffffff" strokeWidth="1"/>
      <path d="M12 15l-3.5 6.5h7L12 15z" fill="#ffffff"/>
    </svg>
);

export const FighterAvatar: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 5px #ff5733)' }}>
        <path d="M12 2 L22 12 L12 22 L12 17 L2 12 L12 7 Z" fill="#ff5733" stroke="#ffffff" strokeWidth="1"/>
    </svg>
);

export const InterceptorAvatar: React.FC = () => (
    <svg viewBox="0 0 24 24" className="w-full h-full" style={{ filter: 'drop-shadow(0 0 5px #33ff57)' }}>
        <path d="M12 2 L14 10 L22 11 L15 15 L17 22 L12 18 L7 22 L9 15 L2 11 L10 10 Z" fill="#33ff57" stroke="#ffffff" strokeWidth="1"/>
    </svg>
);
