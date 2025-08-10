import React, { useState, useEffect } from 'react';
import { useGame } from '../contexts/GameContext';
import { motion, AnimatePresence } from 'framer-motion';

const GameUI = ({ currentWord, level, score, theme, onBackToMenu, onToggleCamera }) => {
  const { assembledWord, isHandDetected, timeLeft, updateTime } = useGame();
  const [hint, setHint] = useState('');
  const [showHint, setShowHint] = useState(false);

  // Timer logic
  useEffect(() => {
    if (timeLeft <= 0) return; // Stop timer when it reaches 0
    
    const timer = setInterval(() => {
      updateTime(Math.max(0, timeLeft - 1)); // Ensure it doesn't go below 0
    }, 1000);

    return () => clearInterval(timer);
  }, [updateTime, timeLeft]);

  // Generate hints based on theme
  useEffect(() => {
    const hints = {
      animals: {
        'CAT': '🐱 Petit animal domestique qui miaule',
        'DOG': '🐶 Le meilleur ami de l\'homme',
        'BIRD': '🐦 Animal qui vole dans le ciel',
        'FISH': '🐟 Animal qui vit dans l\'eau'
      },
      colors: {
        'RED': '🔴 Couleur du sang et des roses',
        'BLUE': '🔵 Couleur du ciel et de l\'océan',
        'GREEN': '🟢 Couleur de l\'herbe et des feuilles',
        'PINK': '🩷 Couleur douce et romantique'
      },
      fruits: {
        'APPLE': '🍎 Fruit rouge ou vert qui pousse sur un arbre',
        'PEAR': '🍐 Fruit en forme de goutte',
        'GRAPE': '🍇 Petits fruits qui poussent en grappe',
        'PLUM': '🟣 Petit fruit violet ou rouge'
      }
    };

    setHint(hints[theme]?.[currentWord] || '');
  }, [currentWord, theme]);

  const progress = currentWord ? (assembledWord.length / currentWord.length) * 100 : 0;
  const timeProgress = (timeLeft / 60) * 100;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black to-transparent">
        <div className="flex justify-between items-center text-white">
          {/* Level and theme */}
          <div className="flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <span className="text-sm font-medium">Niveau {level}</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2">
              <span className="text-sm font-medium capitalize">{theme}</span>
            </div>
          </div>

          {/* Score */}
          <div className="bg-yellow-500 bg-opacity-20 rounded-lg px-4 py-2">
            <span className="text-lg font-bold">🏆 {score}</span>
          </div>

          {/* Menu and camera buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToMenu}
              className="bg-red-500 bg-opacity-20 hover:bg-opacity-40 rounded-lg px-4 py-2 pointer-events-auto transition-all duration-300"
            >
              <span className="text-sm font-medium">Menu</span>
            </button>
            {onToggleCamera && (
              <button
                onClick={onToggleCamera}
                className="bg-blue-500 bg-opacity-20 hover:bg-opacity-40 rounded-lg px-4 py-2 pointer-events-auto transition-all duration-300"
                aria-label="Basculer l'aperçu de la caméra"
              >
                📷 Caméra
              </button>
            )}
          </div>
        </div>

        {/* Timer */}
        <div className="mt-4">
          <div className="bg-white bg-opacity-20 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                timeProgress > 30 ? 'bg-green-500' : 
                timeProgress > 10 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${timeProgress}%` }}
            />
          </div>
          <div className="text-center mt-1 text-white text-sm">
            Temps restant: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          {/* Word hint */}
          <div className="bg-white bg-opacity-90 rounded-xl p-6 mb-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Forme le mot :</h2>
            <div className="text-4xl font-bold text-blue-600 mb-4">{currentWord}</div>
            
            {/* Hint toggle */}
            <button
              onClick={() => setShowHint(!showHint)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg pointer-events-auto transition-all duration-300"
            >
              {showHint ? 'Cacher' : 'Voir'} l'indice
            </button>
            
            {showHint && (
              <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
                <p className="text-gray-700">{hint}</p>
              </div>
            )}
          </div>

          {/* Progress */}
          <div className="bg-white bg-opacity-90 rounded-xl p-4 shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Progression</h3>
            <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 text-center">
              <span className="text-lg font-bold text-gray-700">
                {assembledWord || '...'} ({assembledWord.length}/{currentWord?.length || 0})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom instructions + calibration */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
        <div className="bg-white bg-opacity-20 rounded-xl p-4 text-white text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">👋</span>
              <span>Montre ta main</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">👆</span>
              <span>Pointe vers les lettres</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl">⏱️</span>
              <span>Garde le doigt près pour sélectionner</span>
            </div>
          </div>
          <div className="mt-3 text-xs opacity-80">
            Astuce: Éloigne-toi de l'écran et assure-toi d'avoir un bon éclairage pour une détection plus précise.
          </div>
        </div>
      </div>

      {/* Hand tracking status */}
      <div className="absolute bottom-4 right-4">
        <div className={`px-3 py-2 rounded-lg text-sm font-medium ${
          isHandDetected 
            ? 'bg-green-500 bg-opacity-20 text-green-300' 
            : 'bg-red-500 bg-opacity-20 text-red-300'
        }`}>
          <span className="inline-block w-2 h-2 rounded-full mr-2 bg-current"></span>
          {isHandDetected ? 'Main détectée' : 'Recherche de main...'}
        </div>
      </div>

      {/* Success animation overlay */}
      {assembledWord === currentWord && assembledWord.length > 0 && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 text-center shadow-2xl animate-pulse">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-green-600 mb-2">Bravo !</h2>
            <p className="text-lg text-gray-700">Tu as formé le mot "{currentWord}" !</p>
            <div className="mt-4 text-2xl font-bold text-yellow-600">
              +{(currentWord?.length || 0) * 10 + level * 5} points
            </div>
          </div>
        </div>
      )}

      {/* Time's up overlay */}
      {timeLeft === 0 && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
          <div className="bg-white rounded-xl p-8 text-center shadow-2xl">
            <div className="text-6xl mb-4">⏰</div>
            <h2 className="text-3xl font-bold text-red-600 mb-2">Temps écoulé !</h2>
            <p className="text-lg text-gray-700 mb-4">Le mot était "{currentWord}"</p>
            <button
              onClick={onBackToMenu}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg pointer-events-auto transition-all duration-300"
            >
              Retour au menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameUI;
