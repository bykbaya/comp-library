import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text3D, Center } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Background floating elements
const FloatingShape = ({ position, color, speed, rotationSpeed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += rotationSpeed;
    meshRef.current.rotation.y += rotationSpeed;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
};

const MenuScene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <FloatingShape position={[-4, 2, -5]} color="#4ecdc4" speed={1} rotationSpeed={0.01} />
        <FloatingShape position={[4, -2, -5]} color="#ff6b6b" speed={1.5} rotationSpeed={0.02} />
        <FloatingShape position={[0, 3, -8]} color="#feca57" speed={0.8} rotationSpeed={0.005} />
      </Float>
    </>
  );
};

const GameMenu = ({ onStart, onSettings }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0f172a]">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <MenuScene />
        </Canvas>
      </div>

      {/* Glassmorphism UI Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 drop-shadow-lg mb-4">
            WORD WIZARD
          </h1>
          <p className="text-xl text-blue-200 font-light tracking-widest uppercase">
            Master the Art of Language
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col gap-6 w-full max-w-md"
        >
          <button
            onClick={onStart}
            className="group relative px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative text-2xl font-bold text-white tracking-wider group-hover:text-blue-200">
              PLAY NOW
            </span>
          </button>

          <button
            onClick={onSettings}
            className="group relative px-8 py-4 bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-black/40 hover:scale-105"
          >
            <span className="relative text-xl font-medium text-gray-300 group-hover:text-white">
              SETTINGS
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 text-gray-500 text-sm"
        >
          Powered by Hand Tracking Technology
        </motion.div>
      </div>
    </div>
  );
};

export default GameMenu;
