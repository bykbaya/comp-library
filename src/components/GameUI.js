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
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
        <div className="flex gap-4">
          {/* Level Badge */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 text-white shadow-lg">
            <div className="text-xs text-blue-200 uppercase tracking-wider font-bold">Level</div>
            <div className="text-2xl font-black">{level}</div>
          </div>

          {/* Theme Badge */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-3 text-white shadow-lg">
            <div className="text-xs text-purple-200 uppercase tracking-wider font-bold">Theme</div>
            <div className="text-xl font-bold capitalize">{theme}</div>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Score Badge */}
          <div className="bg-yellow-500/20 backdrop-blur-md border border-yellow-500/30 rounded-2xl px-6 py-3 text-white shadow-lg">
            <div className="text-xs text-yellow-200 uppercase tracking-wider font-bold">Score</div>
            <div className="text-2xl font-black text-yellow-400">{score}</div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-2 pointer-events-auto">
            <button
              onClick={onBackToMenu}
              className="bg-red-500/20 hover:bg-red-500/40 backdrop-blur-md border border-red-500/30 rounded-xl px-4 py-2 text-white transition-all"
            >
              Exit
            </button>
            {onToggleCamera && (
              <button
                onClick={onToggleCamera}
                className="bg-blue-500/20 hover:bg-blue-500/40 backdrop-blur-md border border-blue-500/30 rounded-xl px-4 py-2 text-white transition-all"
              >
                📷 Cam
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gray-800/50">
        <motion.div
          className="h-full bg-gradient-to-r from-green-400 to-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
          initial={{ width: '100%' }}
          animate={{ width: `${timeProgress}%` }}
          transition={{ duration: 1, ease: "linear" }}
        />
      </div>

      {/* Right Sidebar - Glassmorphism */}
      <div className="absolute top-32 right-6 w-80 flex flex-col gap-4">
        {/* Target Word Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white/80 font-bold uppercase tracking-wider text-sm">Target Word</h3>
            <button
              onClick={() => setShowHint(!showHint)}
              className="pointer-events-auto text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              💡 Hint
            </button>
          </div>

          <div className="text-center mb-6">
            <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 drop-shadow-sm tracking-widest">
              {currentWord}
            </div>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-sm text-white/80 bg-white/5 rounded-lg p-3 border border-white/10"
              >
                {hint}
              </motion.div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-white/60 font-medium">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-black/30 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-500"
                animate={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 50 }}
              />
            </div>
            <div className="text-center mt-2">
              <span className="text-2xl font-bold text-white tracking-widest">
                {assembledWord || <span className="opacity-30">...</span>}
              </span>
            </div>
          </div>
        </div>

        {/* Hand Tracking Status */}
        <div className={`
          rounded-2xl p-4 backdrop-blur-md border transition-colors duration-300 flex items-center gap-3
          ${isHandDetected
            ? 'bg-green-500/10 border-green-500/30 text-green-200'
            : 'bg-red-500/10 border-red-500/30 text-red-200'}
        `}>
          <div className={`w-3 h-3 rounded-full ${isHandDetected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
          <span className="font-medium text-sm">
            {isHandDetected ? 'Hand Detected' : 'Show Hand to Play'}
          </span>
        </div>
      </div>

      {/* Bottom Instructions */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-8 py-3 text-white/80 text-sm font-medium shadow-xl">
          👋 Use your index finger to select letters • Pinch or dwell to confirm
        </div>
      </div>

      {/* Success Overlay */}
      <AnimatePresence>
        {assembledWord === currentWord && assembledWord.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-gradient-to-br from-blue-600/90 to-purple-600/90 p-1 rounded-3xl shadow-2xl"
            >
              <div className="bg-gray-900/90 rounded-[22px] p-12 text-center backdrop-blur-xl">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-8xl mb-6"
                >
                  🎉
                </motion.div>
                <h2 className="text-5xl font-black text-white mb-2 tracking-tight">
                  AWESOME!
                </h2>
                <p className="text-xl text-blue-200 mb-8 font-light">
                  You spelled <span className="font-bold text-white">"{currentWord}"</span>
                </p>

                {/* Stars Animation */}
                <div className="flex justify-center gap-4 mb-8">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
                      className="text-6xl text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]"
                    >
                      ⭐
                    </motion.div>
                  ))}
                </div>

                <div className="text-2xl font-bold text-white bg-white/10 rounded-xl py-3 px-8 inline-block">
                  +{score} Points
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GameUI;
