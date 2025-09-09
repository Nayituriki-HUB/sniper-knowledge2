
import React from 'react';

interface TargetProps {
  text: string;
  onClick: () => void;
  isRevealed: boolean;
  isCorrect: boolean;
  isSelected: boolean;
}

const Target: React.FC<TargetProps> = ({ text, onClick, isRevealed, isCorrect, isSelected }) => {
  
  const getTargetClasses = () => {
    let baseClasses = `
      relative w-64 h-20 flex items-center justify-center p-4 rounded-lg 
      border-2 border-dashed transition-all duration-300 cursor-none transform
      font-roboto-mono text-center
    `;

    if (isRevealed) {
      if (isCorrect) {
        return `${baseClasses} bg-green-500/50 border-green-400 text-white animate-hit`;
      }
      if (isSelected && !isCorrect) {
        return `${baseClasses} bg-red-500/50 border-red-500 text-white animate-miss`;
      }
      return `${baseClasses} bg-gray-700/50 border-gray-600 text-gray-400 opacity-50`;
    }

    return `${baseClasses} bg-gray-800/50 border-cyan-400 text-cyan-300 hover:bg-cyan-400/20 hover:scale-105`;
  };

  return (
    <button
      onClick={onClick}
      disabled={isRevealed}
      className={getTargetClasses()}
    >
      <span className="z-10">{text}</span>
    </button>
  );
};

export default Target;
