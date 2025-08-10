import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import HandTracker from './HandTracker';
import GameScene from './GameScene';
import GameUI from './GameUI';
import { GameProvider } from '../contexts/GameContext';
import { motion } from 'framer-motion';

const EducationalGame = () => {
  const [gameState, setGameState] = useState('menu'); // 'menu', 'tutorial', 'playing', 'completed'
  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState('animals');
  // Camera-based hand tracking only (no mouse simulation)
  const [showCamera, setShowCamera] = useState(true);

  const themes = {
    animals: ['CAT', 'DOG', 'BIRD', 'FISH'],
    colors: ['RED', 'BLUE', 'GREEN', 'PINK'],
    fruits: ['APPLE', 'PEAR', 'GRAPE', 'PLUM']
  };

  const startGame = useCallback((theme) => {
    setSelectedTheme(theme);
    setGameState('tutorial');
    setCurrentLevel(1);
    setScore(0);
  }, []);

  const skipTutorial = useCallback(() => {
    setGameState('playing');
  }, []);

  const nextLevel = useCallback(() => {
    setCurrentLevel(prev => {
      const newLevel = prev + 1;
      if (newLevel > themes[selectedTheme].length) {
        setGameState('completed');
      }
      return newLevel;
    });
  }, [selectedTheme, themes]);

  const backToMenu = useCallback(() => {
    setGameState('menu');
    setCurrentLevel(1);
    setScore(0);
  }, []);

  if (gameState === 'menu') {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
          <h1 className="text-4xl font-extrabold text-center mb-8 text-indigo-800 animate-pulse">
            🎮 Jeu des Lettres
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Utilise tes mains pour former des mots ! Sélectionne un thème pour commencer.
          </p>
          {/* Camera-only tracking */}
          <div className="mb-6 text-center text-sm text-gray-600">
            Assure-toi d'autoriser l'accès à la caméra pour jouer avec tes mains.
          </div>
          <div className="space-y-4">
            {Object.keys(themes).map((theme) => (
              <motion.button
                key={theme}
                onClick={() => startGame(theme)}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ delay: 0.1 }}
              >
                <span className="text-lg font-semibold capitalize">{theme}</span>
                <div className="text-sm opacity-90 mt-1">
                  {themes[theme].join(' • ')}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'tutorial') {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full mx-4">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 animate-bounce">
            📚 Comment jouer
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-full p-2 mt-1">
                <span className="text-blue-600 text-xl">👋</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Étape 1: Active ta caméra</h3>
                <p className="text-gray-600">Place ta main devant la caméra pour commencer le tracking.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 rounded-full p-2 mt-1">
                <span className="text-green-600 text-xl">👆</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Étape 2: Sélectionne les lettres</h3>
                <p className="text-gray-600">Pointe ton index vers les lettres flottantes pour les sélectionner.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 rounded-full p-2 mt-1">
                <span className="text-purple-600 text-xl">🔤</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Étape 3: Forme le mot</h3>
                <p className="text-gray-600">Assemble les lettres dans l'ordre pour former le mot affiché.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-orange-100 rounded-full p-2 mt-1">
                <span className="text-orange-600 text-xl">⏱️</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Étape 4: Sélectionne par proximité</h3>
                <p className="text-gray-600">Garde ton doigt près d'une lettre pendant un moment pour la sélectionner automatiquement.</p>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-4 mt-8">
            <motion.button
              onClick={skipTutorial}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Commencer à jouer
            </motion.button>
            <motion.button
              onClick={backToMenu}
              className="py-3 px-6 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Retour
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'completed') {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4">
          <h2 className="text-4xl font-bold text-center mb-6 text-gray-800 animate-pulse">
            🎉 Félicitations !
          </h2>
          
          <div className="text-center space-y-4">
            <div className="text-6xl">🏆</div>
            <p className="text-xl text-gray-700">Tu as terminé tous les niveaux !</p>
            <div className="bg-yellow-100 rounded-lg p-4">
              <div className="text-2xl font-bold text-yellow-800">Score final</div>
              <div className="text-4xl font-bold text-yellow-600">{score}</div>
            </div>
          </div>
          
          <div className="flex space-x-4 mt-8">
            <motion.button
              onClick={() => startGame(selectedTheme)}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Rejouer
            </motion.button>
            <motion.button
              onClick={backToMenu}
              className="py-3 px-6 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              Menu
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  // Game playing state
  return (
    <GameProvider>
      <div className="w-full h-screen relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        {/* Decorative floating stars */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-ping"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${2 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

  {/* Hand Tracker (camera only) */}
  {showCamera && <HandTracker />}

        {/* 3D Game Scene */}
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50 }}
          className="absolute inset-0"
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <GameScene 
            currentWord={themes[selectedTheme][currentLevel - 1]}
            level={currentLevel}
            onLevelComplete={nextLevel}
            onScoreUpdate={setScore}
            theme={selectedTheme}
          />
          <OrbitControls enablePan={false} enableZoom={false} />
        </Canvas>
        
        {/* UI Overlay */}
        <GameUI 
          currentWord={themes[selectedTheme][currentLevel - 1]}
          level={currentLevel}
          score={score}
          theme={selectedTheme}
          onBackToMenu={backToMenu}
          onToggleCamera={() => setShowCamera((v) => !v)}
        />
      </div>
    </GameProvider>
  );
};

export default EducationalGame;
