import React from 'react';
import { motion } from 'framer-motion';

const LevelNode = ({ level, status, position, onClick, theme }) => {
    // status: 'locked', 'unlocked', 'completed'
    const isLocked = status === 'locked';
    const isCompleted = status === 'completed';
    const isCurrent = status === 'unlocked';

    return (
        <motion.div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: level * 0.1, type: 'spring' }}
            onClick={() => !isLocked && onClick(level)}
        >
            <div className="relative group">
                {/* Pulse effect for current level */}
                {isCurrent && (
                    <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75" />
                )}

                {/* Node Circle */}
                <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-lg transition-all duration-300
            ${isLocked ? 'bg-gray-700 border-gray-600 text-gray-500' :
                            isCompleted ? 'bg-green-500 border-green-400 text-white' :
                                'bg-blue-600 border-blue-400 text-white hover:scale-110'}
          `}
                >
                    {isLocked ? (
                        <span className="text-2xl">🔒</span>
                    ) : isCompleted ? (
                        <span className="text-2xl">⭐</span>
                    ) : (
                        <span className="text-2xl font-bold">{level}</span>
                    )}
                </div>

                {/* Tooltip */}
                {!isLocked && (
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none">
                        {theme}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const LevelMap = ({ levels, currentLevel, completedLevels, onSelectLevel, onBack }) => {
    // Generate a wavy path for levels
    const generatePath = () => {
        let path = `M ${levels[0].position.x} ${levels[0].position.y}`;
        for (let i = 1; i < levels.length; i++) {
            const prev = levels[i - 1].position;
            const curr = levels[i].position;
            // Simple curve control point
            const cpX = (prev.x + curr.x) / 2;
            const cpY = (prev.y + curr.y) / 2 + (i % 2 === 0 ? 20 : -20);
            path += ` Q ${cpX} ${cpY}, ${curr.x} ${curr.y}`;
        }
        return path;
    };

    return (
        <div className="relative w-full h-screen bg-[#0f172a] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 p-6 z-10 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-white/10 backdrop-blur rounded-lg text-white hover:bg-white/20 transition-colors"
                >
                    ← Back
                </button>
                <h2 className="text-3xl font-bold text-white">Adventure Map</h2>
                <div className="w-20" /> {/* Spacer */}
            </div>

            {/* Map Area */}
            <div className="flex-1 relative overflow-y-auto overflow-x-hidden">
                <div className="min-h-[150vh] relative w-full max-w-4xl mx-auto my-20">
                    {/* Connecting Path */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                        <path
                            d={generatePath()}
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.2)"
                            strokeWidth="8"
                            strokeLinecap="round"
                        />
                        <path
                            d={generatePath()}
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray="10 10"
                            className="animate-dash"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#4ecdc4" />
                                <stop offset="100%" stopColor="#ff6b6b" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Level Nodes */}
                    {levels.map((level) => {
                        let status = 'locked';
                        if (completedLevels.includes(level.id)) status = 'completed';
                        else if (level.id === currentLevel) status = 'unlocked';

                        return (
                            <LevelNode
                                key={level.id}
                                level={level.id}
                                theme={level.theme}
                                status={status}
                                position={level.position}
                                onClick={() => onSelectLevel(level.id)}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default LevelMap;
