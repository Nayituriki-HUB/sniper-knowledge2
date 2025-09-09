import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, Topic } from './types';
import { fetchTriviaQuestions } from './services/geminiService';
import * as soundService from './services/soundService';
import StartScreen from './components/StartScreen';
import Loader from './components/Loader';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import Crosshair from './components/Crosshair';
import UpgradeScreen from './components/UpgradeScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Start);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isPro, setIsPro] = useState(false);
  const [isMuted, setIsMuted] = useState(soundService.getIsMuted());

  useEffect(() => {
    // Preload background image
    const img = new Image();
    img.src = 'https://picsum.photos/seed/sniper-bg/1920/1080';
    // Preload sounds
    soundService.preloadSounds();
  }, []);

  const handleStartGame = useCallback(async (topic: Topic) => {
    setGameState(GameState.Loading);
    const fetchedQuestions = await fetchTriviaQuestions(topic);
    setQuestions(fetchedQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setGameState(GameState.Playing);
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setGameState(GameState.GameOver);
    }
  }, [currentQuestionIndex, questions.length]);

  const handleRestart = useCallback(() => {
    setGameState(GameState.Start);
  }, []);

  const handleGoToUpgrade = useCallback(() => {
    setGameState(GameState.Upgrading);
  }, []);

  const handleUpgradeSuccess = useCallback(() => {
    setIsPro(true);
    setGameState(GameState.Start);
  }, []);

  const handleToggleMute = () => {
    setIsMuted(soundService.toggleMute());
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Start:
        return <StartScreen onStart={handleStartGame} onUpgradeClick={handleGoToUpgrade} isPro={isPro} />;
      case GameState.Loading:
        return <Loader text="GENERATING INTEL..." />;
      case GameState.Playing:
        return questions.length > 0 && (
          <GameScreen
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            score={score}
            onAnswer={handleAnswer}
            isPro={isPro}
          />
        );
      case GameState.GameOver:
        return <GameOverScreen score={score} totalQuestions={questions.length} onRestart={handleRestart} />;
      case GameState.Upgrading:
        return <UpgradeScreen onUpgradeSuccess={handleUpgradeSuccess} onBack={() => setGameState(GameState.Start)} />;
      default:
        return <StartScreen onStart={handleStartGame} onUpgradeClick={handleGoToUpgrade} isPro={isPro} />;
    }
  };

  return (
    <main 
      className="h-screen w-screen bg-gray-900 overflow-hidden flex items-center justify-center cursor-none bg-cover bg-center"
      style={{ backgroundImage: "url('https://picsum.photos/seed/sniper-bg/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      <div className="relative w-full h-full max-w-7xl mx-auto p-4 animate-scope-in">
        {gameState === GameState.Playing && <Crosshair />}
        {renderContent()}
        <button
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          className="fixed bottom-4 right-4 w-14 h-14 bg-gray-800/80 border-2 border-cyan-400 rounded-full
                     flex items-center justify-center text-cyan-300 hover:bg-cyan-400/20 transition-all z-50 cursor-pointer"
        >
          {isMuted ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path d="M7 9a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5A.75.75 0 017 9z" />
              <path fillRule="evenodd" d="M3.5 2.75a.75.75 0 00-1.5 0v14.5a.75.75 0 001.5 0V2.75zM8.409 3.018a.75.75 0 01.841.22l5.5 6.5a.75.75 0 010 .924l-5.5 6.5a.75.75 0 01-1.06-.924L13.19 10 8.19 3.962a.75.75 0 01.219-.944z" clipRule="evenodd" />
              <path d="M11.955 3.018a.75.75 0 01.841.22l5.5 6.5a.75.75 0 010 .924l-5.5 6.5a.75.75 0 01-1.06-.924L16.69 10l-5.001-6.038a.75.75 0 01.266-.944z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
              <path d="M7 9a.75.75 0 01.75-.75h4.5a.75.75 0 010 1.5h-4.5A.75.75 0 017 9z" />
              <path fillRule="evenodd" d="M2 2.75A.75.75 0 012.75 2h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 2.75zM2.5 6.75A.75.75 0 001 7.5v5a.75.75 0 001.5 0v-5A.75.75 0 002.5 6.75zM6.19 3.962A.75.75 0 016 3.018l5.001 6.038a.75.75 0 01-1.06.924l-5.5-6.5a.75.75 0 01.75-.518z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M12.81 3.962a.75.75 0 01-.22.841L7.59 10l5.001-6.038a.75.75 0 01.22-.841zM7.19 16.038a.75.75 0 01-.219.944l-5.5-6.5a.75.75 0 011.06-.924l5.001 6.038a.75.75 0 01-.342.442z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>
    </main>
  );
};

export default App;