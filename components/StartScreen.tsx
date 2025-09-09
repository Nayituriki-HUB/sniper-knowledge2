import React from 'react';
import { Topic } from '../types';
import { playSound, SoundEffect } from '../services/soundService';

interface StartScreenProps {
  onStart: (topic: Topic) => void;
  onUpgradeClick: () => void;
  isPro: boolean;
}

const topics: Topic[] = ['General Knowledge', 'Science & Nature', 'History', 'Movies', 'Video Games'];

const StartScreen: React.FC<StartScreenProps> = ({ onStart, onUpgradeClick, isPro }) => {
  const [selectedTopic, setSelectedTopic] = React.useState<Topic>(topics[0]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full text-center text-white animate-fadeIn">
       {isPro && (
        <div className="absolute top-4 right-4 px-4 py-2 bg-yellow-400 text-gray-900 font-orbitron rounded-lg shadow-lg animate-fadeIn shadow-yellow-500/50">
          PRO VERSION
        </div>
      )}
      <h1 className="text-6xl md:text-8xl font-orbitron text-cyan-300 tracking-wider">
        SNIPER KNOWLEDGE
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-300 font-roboto-mono">
        Your mission: Eliminate ignorance. Choose your field of engagement, acquire your target, and fire when ready. Good luck, soldier.
      </p>

      <div className="mt-12 w-full max-w-md">
        <label htmlFor="topic" className="block text-xl font-orbitron text-cyan-300 mb-2">Select Topic:</label>
        <select
          id="topic"
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value as Topic)}
          className="w-full p-3 bg-gray-800 border-2 border-cyan-400 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-300 font-roboto-mono"
        >
          {topics.map(topic => (
            <option key={topic} value={topic}>{topic}</option>
          ))}
        </select>
      </div>

      <button
        onClick={() => {
          playSound(SoundEffect.Click);
          onStart(selectedTopic);
        }}
        className="mt-8 px-12 py-4 font-orbitron text-2xl text-gray-900 bg-cyan-300 rounded-md
                   hover:bg-white hover:text-red-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30"
      >
        START MISSION
      </button>

      {!isPro && (
        <button
          onClick={() => {
            playSound(SoundEffect.Click);
            onUpgradeClick();
          }}
          className="mt-6 px-8 py-3 font-orbitron text-lg text-yellow-300 border-2 border-yellow-300 rounded-md
                     hover:bg-yellow-300 hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
        >
          UPGRADE TO PRO ($500)
        </button>
      )}
    </div>
  );
};

export default StartScreen;