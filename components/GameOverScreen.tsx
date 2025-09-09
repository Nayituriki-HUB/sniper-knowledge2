import React from 'react';
import { playSound, SoundEffect } from '../services/soundService';

interface GameOverScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const accuracy = totalQuestions > 0 ? ((score / totalQuestions) * 100).toFixed(0) : 0;

  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-white animate-fadeIn">
      <h1 className="text-6xl font-orbitron text-red-500 tracking-wider">
        MISSION OVER
      </h1>
      <p className="mt-4 text-xl text-gray-300 font-roboto-mono">
        Debriefing complete. Here are your results.
      </p>

      <div className="mt-10 p-8 bg-gray-800 border-2 border-dashed border-cyan-400 rounded-lg w-full max-w-md">
        <div className="flex justify-between text-2xl font-roboto-mono mb-4">
          <span className="text-gray-400">Targets Hit:</span>
          <span className="text-cyan-300">{score}</span>
        </div>
        <div className="flex justify-between text-2xl font-roboto-mono mb-4">
          <span className="text-gray-400">Total Targets:</span>
          <span className="text-cyan-300">{totalQuestions}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-4 my-4">
          <div className="bg-cyan-400 h-4 rounded-full" style={{ width: `${accuracy}%` }}></div>
        </div>
        <div className="flex justify-between text-3xl font-orbitron mt-6">
          <span className="text-gray-400">Accuracy:</span>
          <span className="text-green-400">{accuracy}%</span>
        </div>
      </div>
      
      <button
        onClick={() => {
          playSound(SoundEffect.Click);
          onRestart();
        }}
        className="mt-12 px-10 py-4 font-orbitron text-xl text-gray-900 bg-cyan-300 rounded-md
                   hover:bg-white transition-colors duration-300 transform hover:scale-105"
      >
        PLAY AGAIN
      </button>
    </div>
  );
};

export default GameOverScreen;