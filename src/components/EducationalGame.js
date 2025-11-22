import React, { useState, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import HandTracker from './HandTracker';
import GameScene from './GameScene';
import GameUI from './GameUI';
import GameMenu from './GameMenu';
import LevelMap from './LevelMap';
import { GameProvider } from '../contexts/GameContext';

const LEVELS = [
  { id: 1, theme: 'animals', word: 'CAT', position: { x: 50, y: 10 } },
  { id: 2, theme: 'colors', word: 'RED', position: { x: 20, y: 25 } },
  { id: 3, theme: 'fruits', word: 'APPLE', position: { x: 80, y: 40 } },
  { id: 4, theme: 'animals', word: 'DOG', position: { x: 40, y: 55 } },
  { id: 5, theme: 'colors', word: 'BLUE', position: { x: 60, y: 70 } },
  { id: 6, theme: 'fruits', word: 'PEAR', position: { x: 30, y: 85 } },
];

const EducationalGame = () => {
  const [gameState, setGameState] = useState('menu'); // 'menu', 'map', 'playing', 'completed'
  const [currentLevelId, setCurrentLevelId] = useState(1);
  const [score, setScore] = useState(0);
  const [unlockedLevels, setUnlockedLevels] = useState([1]);
  const [completedLevels, setCompletedLevels] = useState([]);
  const [showCamera, setShowCamera] = useState(true);

  const currentLevel = LEVELS.find(l => l.id === currentLevelId);

  const speakWord = (word) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartGame = () => {
    setGameState('map');
  };

  const handleSelectLevel = (levelId) => {
    setCurrentLevelId(levelId);
    setGameState('playing');
    setScore(0);
  };

  const handleLevelComplete = useCallback(() => {
    speakWord(currentLevel.word);

    // Unlock next level
    const nextLevelId = currentLevelId + 1;
    if (!unlockedLevels.includes(nextLevelId) && nextLevelId <= LEVELS.length) {
      setUnlockedLevels(prev => [...prev, nextLevelId]);
    }

    if (!completedLevels.includes(currentLevelId)) {
      setCompletedLevels(prev => [...prev, currentLevelId]);
    }

    // Show success for a moment then go back to map
    setTimeout(() => {
      setGameState('map');
    }, 3000);
  }, [currentLevelId, unlockedLevels, completedLevels, currentLevel]);

  const handleBackToMenu = () => {
    setGameState('menu');
  };

  const handleBackToMap = () => {
    setGameState('map');
  };

  if (gameState === 'menu') {
    return <GameMenu onStart={handleStartGame} onSettings={() => { }} />;
  }

  if (gameState === 'map') {
    return (
      <LevelMap
        levels={LEVELS}
        currentLevel={Math.max(...unlockedLevels)}
        completedLevels={completedLevels}
        onSelectLevel={handleSelectLevel}
        onBack={handleBackToMenu}
      />
    );
  }

  return (
    <GameProvider>
      <div className="w-full h-screen relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 overflow-hidden">
        {/* Background Particles/Effects could go here */}

        {/* Hand Tracker */}
        {showCamera && <HandTracker />}

        {/* 3D Game Scene */}
        <Canvas
          camera={{ position: [0, 0, 14], fov: 45 }}
          className="absolute inset-0"
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <React.Suspense fallback={null}>
            <GameScene
              currentWord={currentLevel.word}
              level={currentLevelId}
              onLevelComplete={handleLevelComplete}
              onScoreUpdate={setScore}
              theme={currentLevel.theme}
            />
          </React.Suspense>
          <OrbitControls enablePan={false} enableZoom={false} />
        </Canvas>

        {/* UI Overlay */}
        <GameUI
          currentWord={currentLevel.word}
          level={currentLevelId}
          score={score}
          theme={currentLevel.theme}
          onBackToMenu={handleBackToMap}
          onToggleCamera={() => setShowCamera((v) => !v)}
        />
      </div>
    </GameProvider>
  );
};

export default EducationalGame;
