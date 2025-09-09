
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import Target from './Target';
import { playSound, SoundEffect } from '../services/soundService';

interface GameScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  onAnswer: (isCorrect: boolean) => void;
  isPro: boolean;
}

const GameScreen: React.FC<GameScreenProps> = ({ question, questionNumber, totalQuestions, score, onAnswer, isPro }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsRevealed(false);
  }, [question]);

  // Play scope-in sound only once when the game screen mounts for the first time
  useEffect(() => {
    playSound(SoundEffect.ScopeIn);
  }, []);

  const handleTargetClick = (option: string) => {
    if (isRevealed) return;

    setSelectedAnswer(option);
    setIsRevealed(true);
    const isCorrect = option === question.correctAnswer;
    
    // Play a reveal sound immediately for feedback
    playSound(SoundEffect.Reveal);

    // Play hit or miss sound shortly after to sync with visual animation
    setTimeout(() => {
      if (isCorrect) {
        playSound(SoundEffect.Hit);
      } else {
        playSound(SoundEffect.Miss);
      }
    }, 100);
    
    setTimeout(() => {
      onAnswer(isCorrect);
    }, isPro ? 3000 : 1500); // Give pro users more time to read the fact
  };
  
  // Randomize target positions
  const [positions, setPositions] = useState<{top: string, left: string}[]>([]);

  useEffect(() => {
      const generatePositions = () => {
          const newPos = [
              { top: '20%', left: '15%' },
              { top: '20%', left: '65%' },
              { top: '55%', left: '15%' },
              { top: '55%', left: '65%' },
          ];
          // Shuffle positions
          for (let i = newPos.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [newPos[i], newPos[j]] = [newPos[j], newPos[i]];
          }
          setPositions(newPos);
      };
      generatePositions();
  }, [question]);


  return (
    <div className="relative w-full h-full flex flex-col items-center justify-start p-4 md:p-8 animate-fadeIn">
      {/* HUD */}
      <div className="w-full flex justify-between items-center font-orbitron text-lg md:text-2xl text-cyan-300 p-4 bg-black/30 rounded-lg border border-cyan-500/50 mb-4">
        <div>SCORE: <span className="text-white">{score}</span></div>
        {isPro && <div className="text-yellow-400 text-lg animate-pulse">PRO</div>}
        <div>TARGET: <span className="text-white">{questionNumber} / {totalQuestions}</span></div>
      </div>

      {/* Question */}
      <div className="w-full text-center my-4 md:my-8">
        <p className="text-xl md:text-3xl font-roboto-mono text-white p-4 bg-black/30 rounded-lg">
          {question.question}
        </p>
      </div>

      {/* Targets */}
      <div className="relative flex-1 w-full max-w-5xl">
        {question.options.map((option, index) => (
          positions[index] && (
            <div 
              key={option} 
              className="absolute transition-all duration-500"
              style={{...positions[index]}}
            >
              <Target
                text={option}
                onClick={() => handleTargetClick(option)}
                isRevealed={isRevealed}
                isCorrect={option === question.correctAnswer}
                isSelected={option === selectedAnswer}
              />
            </div>
          )
        ))}
      </div>

      {/* Real Knowledge Box */}
      {isPro && isRevealed && question.realKnowledge && (
        <div 
          className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 max-w-4xl p-4 bg-gray-900/90 border-2 border-cyan-400 rounded-lg shadow-lg shadow-cyan-500/20 animate-fadeIn"
          aria-live="polite"
        >
          <h3 className="text-lg font-orbitron text-yellow-400 mb-2">INTEL:</h3>
          <p className="font-roboto-mono text-white text-base">
            {question.realKnowledge}
          </p>
        </div>
      )}
    </div>
  );
};

export default GameScreen;
