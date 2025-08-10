import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, Center } from '@react-three/drei';
import { Vector3 } from 'three';
import * as THREE from 'three';
import { useGame } from '../contexts/GameContext';
import { useAudio } from '../hooks/useAudio';

const themeColors = {
  animals: '#4ecdc4',
  colors: '#ff6b6b',
  fruits: '#feca57',
  default: '#45b7d1',
};

const Sparkle = ({ position }) => {
  const ref = useRef();
  const [life, setLife] = useState(1);

  useFrame((_, delta) => {
    if (life > 0) {
      setLife(life - delta * 1.5);
      ref.current.scale.setScalar(life);
    }
  });

  return life > 0 ? (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshBasicMaterial color="gold" transparent opacity={life} />
    </mesh>
  ) : null;
};

// Letter component with dwell progress ring
const Letter = ({ letter, position, hovered, isSelected, isInAssembly, theme, dwellProgress = 0 }) => {
  const meshRef = useRef();
  const ringRef = useRef();
  const progressRingRef = useRef();
  const hoverColor = themeColors[theme] || themeColors.default;

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    // Gentle floating
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.12;

    // Scale feedback
    const target = isInAssembly ? 1.0 : isSelected ? 1.25 : hovered ? 1.12 : 1.0;
    const s = meshRef.current.scale.x + (target - meshRef.current.scale.x) * Math.min(1, 8 * delta);
    meshRef.current.scale.setScalar(s);

    // Hover ring pulse
    if (ringRef.current) {
      ringRef.current.visible = hovered && !isInAssembly;
      if (hovered) {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.06;
        ringRef.current.scale.set(pulse, pulse, pulse);
      }
    }

    // Dwell progress ring
    if (progressRingRef.current) {
      progressRingRef.current.visible = hovered && !isInAssembly && dwellProgress > 0;
      if (hovered && dwellProgress > 0) {
        // Update the ring geometry to show progress
        const angle = (dwellProgress / 100) * Math.PI * 2;
        progressRingRef.current.geometry.dispose();
        progressRingRef.current.geometry = new THREE.RingGeometry(1.1, 1.2, 32, 1, 0, angle);
      }
    }
  });

  return (
    <Center ref={meshRef} position={position}>
      <group>
        {/* Card background */}
        <mesh>
          <boxGeometry args={[1.4, 1.4, 0.25]} />
          <meshStandardMaterial
            color={isSelected ? '#ff6b6b' : hovered ? hoverColor : '#45b7d1'}
            emissive={isSelected ? '#ff3b3b' : hovered ? hoverColor : '#1e5f74'}
            emissiveIntensity={isSelected ? 0.6 : hovered ? 0.35 : 0.2}
          />
        </mesh>
        {/* Hover ring */}
        <mesh ref={ringRef} position={[0, 0, 0.15]}>
          <ringGeometry args={[0.95, 1.0, 32]} />
          <meshBasicMaterial color={hoverColor} transparent opacity={0.7} />
        </mesh>
        {/* Dwell progress ring */}
        <mesh ref={progressRingRef} position={[0, 0, 0.16]}>
          <ringGeometry args={[1.1, 1.2, 32]} />
          <meshBasicMaterial color="#00ff00" transparent opacity={0.8} />
        </mesh>
        {/* Letter */}
        <Text fontSize={0.9} color="white" anchorX="center" anchorY="middle" position={[0, 0, 0.14]}>
          {letter}
        </Text>
      </group>
    </Center>
  );
};

// Assembly zone component
const AssemblyZone = ({ children }) => {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
  });
  return (
    <group position={[0, -2, 0]}>
      <mesh ref={meshRef}>
        <boxGeometry args={[8, 1, 2]} />
        <meshStandardMaterial color="#9b59b6" transparent opacity={0.3} emissive="#9b59b6" emissiveIntensity={0.1} />
      </mesh>
      <group position={[-3, 0.7, 0]}>{children}</group>
    </group>
  );
};

// Delete zone component
const DeleteZone = ({ onDelete, dwellProgress = 0 }) => {
  const meshRef = useRef();
  const progressRingRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.opacity = 0.4 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.05;
      meshRef.current.scale.set(scale, scale, scale);
    }
    
    // Update progress ring
    if (progressRingRef.current) {
      progressRingRef.current.visible = dwellProgress > 0;
      if (dwellProgress > 0) {
        const angle = (dwellProgress / 100) * Math.PI * 2;
        progressRingRef.current.geometry.dispose();
        progressRingRef.current.geometry = new THREE.RingGeometry(1.1, 1.3, 32, 1, 0, angle);
      }
    }
  });

  return (
    <group position={[0, -4, 0]}>
      <mesh ref={meshRef}>
        <boxGeometry args={[2, 1, 0.3]} />
        <meshStandardMaterial color="#e74c3c" emissive="#e74c3c" emissiveIntensity={0.3} transparent opacity={0.4} />
      </mesh>
      {/* Progress ring for delete */}
      <mesh ref={progressRingRef} position={[0, 0, 0.2]}>
        <ringGeometry args={[1.1, 1.3, 32]} />
        <meshBasicMaterial color="#ff0000" transparent opacity={0.8} />
      </mesh>
      <Text fontSize={0.4} color="white" anchorX="center" anchorY="middle" position={[0, 0, 0.2]}>
        🗑️ DELETE
      </Text>
    </group>
  );
};

// Hand cursor - simplified without pinch ripple
const HandCursor = () => {
  const groupRef = useRef();
  const { getFingerTipPosition, isHandDetected } = useGame();

  useFrame((state, delta) => {
    const fingerPos = getFingerTipPosition();
    if (groupRef.current) {
      if (fingerPos) {
        groupRef.current.position.set(fingerPos.x, fingerPos.y, fingerPos.z);
        groupRef.current.visible = isHandDetected;
      } else {
        groupRef.current.visible = false;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.11]} />
        <meshStandardMaterial color="#e74c3c" emissive="#e74c3c" emissiveIntensity={0.7} transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// Main GameScene component
const GameScene = ({ currentWord, level, onLevelComplete, onScoreUpdate, theme }) => {
  const {
    getFingerTipPosition,
    isHandDetected,
    assembledWord,
    addToAssembly,
    clearAssembly,
    removeLastFromAssembly,
    setValidating,
    updateScore,
    hoveredLetter,
    setHoveredLetter,
    hoverStartTime,
    setHoverStartTime,
    dwellProgress,
    setDwellProgress,
  } = useGame();

  const [letters, setLetters] = useState([]);
  const [assemblyLetters, setAssemblyLetters] = useState([]);
  const [isValidated, setIsValidated] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const playPopSound = useAudio('/sounds/pop.mp3', 0.5);

  const DWELL_TIME = 2000; // milliseconds to confirm selection (increased from 1500ms)
  const DELETE_DWELL_TIME = 1500; // milliseconds to delete last letter
  const HOVER_RADIUS = 1.5; // distance threshold for hover detection  // Initialize letters for the current word
  useEffect(() => {
    if (currentWord) {
      const wordLetters = currentWord.split('');
      const availableLetters = [...wordLetters];
      const randomLetters = ['X', 'Y', 'Z', 'Q', 'W', 'R', 'T'];
      const extraLetters = randomLetters.slice(0, Math.max(0, 8 - wordLetters.length));
      availableLetters.push(...extraLetters);
      const shuffledLetters = availableLetters
        .sort(() => Math.random() - 0.5)
        .map((letter, index) => {
          const pos = [
            (index % 4 - 1.5) * 2,
            Math.floor(index / 4) * 2 + 1,
            0,
          ];
          return {
            id: `${letter}-${index}`,
            letter,
            position: pos,
            originalPosition: pos,
          };
        });
      setLetters(shuffledLetters);
      setAssemblyLetters([]);
      setIsValidated(false);
      clearAssembly();
      setHoveredLetter(null);
      setHoverStartTime(null);
      setDwellProgress(0);
    }
  }, [currentWord, clearAssembly, setHoveredLetter, setHoverStartTime, setDwellProgress]);

  const triggerSparkles = (position) => {
    const newSparkles = Array.from({ length: 5 }, () => ({
      id: Math.random(),
      position: [
        position[0] + (Math.random() - 0.5) * 0.5,
        position[1] + (Math.random() - 0.5) * 0.5,
        position[2] + (Math.random() - 0.5) * 0.5,
      ],
    }));
    setSparkles((s) => [...s, ...newSparkles]);
  };

  // Dwell-time hover detection and selection logic
  useFrame((state, delta) => {
    if (!isHandDetected) {
      // Reset hover state when hand is not detected
      if (hoveredLetter) {
        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
      return;
    }

    const fingerPos = getFingerTipPosition();
    if (!fingerPos) {
      if (hoveredLetter) {
        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
      return;
    }

    // Find the closest letter within hover radius
    let closestLetter = null;
    let minDistance = Infinity;

    letters.forEach((letterObj) => {
      const dx = fingerPos.x - letterObj.position[0];
      const dy = fingerPos.y - letterObj.position[1];
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < HOVER_RADIUS && distance < minDistance) {
        minDistance = distance;
        closestLetter = letterObj;
      }
    });

    // Handle hover state changes
    if (closestLetter && closestLetter.id !== hoveredLetter?.id) {
      // Started hovering a new letter
      setHoveredLetter(closestLetter);
      setHoverStartTime(Date.now());
      setDwellProgress(0);
    } else if (!closestLetter && hoveredLetter) {
      // Stopped hovering
      setHoveredLetter(null);
      setHoverStartTime(null);
      setDwellProgress(0);
    } else if (closestLetter && hoveredLetter && closestLetter.id === hoveredLetter.id && hoverStartTime) {
      // Continue hovering the same letter - update dwell progress
      const elapsed = Date.now() - hoverStartTime;
      const progress = Math.min(100, (elapsed / DWELL_TIME) * 100);
      setDwellProgress(progress);

      // Selection confirmed when dwell time is reached
      if (progress >= 100) {
        // Select the letter
        playPopSound();
        triggerSparkles(closestLetter.position);
        
        const newAssemblyLetter = {
          ...closestLetter,
          assemblyIndex: assemblyLetters.length,
          target: [assemblyLetters.length * 1.5, 0, 0],
          position: [...closestLetter.position],
        };
        
        setAssemblyLetters((prev) => [...prev, newAssemblyLetter]);
        addToAssembly({ id: closestLetter.id, letter: closestLetter.letter });
        setLetters((prev) => prev.filter((l) => l.id !== closestLetter.id));
        
        // Reset hover state
        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
    } else {
      // No letter hovered, check for delete zone
      if (assembledWord.length > 0) {
        const deleteZonePos = [0, -4, 0]; // Match DeleteZone position
        const dx = fingerPos.x - deleteZonePos[0];
        const dy = fingerPos.y - deleteZonePos[1];
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 1.5) { // Within delete zone (larger radius for easier targeting)
          if (hoveredLetter?.id !== 'delete-zone') {
            setHoveredLetter({ id: 'delete-zone' });
            setHoverStartTime(Date.now());
            setDwellProgress(0);
          } else if (hoverStartTime) {
            // Continue hovering delete zone
            const elapsed = Date.now() - hoverStartTime;
            const progress = Math.min(100, (elapsed / DELETE_DWELL_TIME) * 100);
            setDwellProgress(progress);
            
            // Delete confirmed when dwell time is reached
            if (progress >= 100) {
              removeLastFromAssembly();
              setAssemblyLetters((prev) => prev.slice(0, -1));
              
              // Reset hover state
              setHoveredLetter(null);
              setHoverStartTime(null);
              setDwellProgress(0);
            }
          }
        } else if (hoveredLetter?.id === 'delete-zone') {
          // Left delete zone
          setHoveredLetter(null);
          setHoverStartTime(null);
          setDwellProgress(0);
        }
      }
    }
  });  // Smoothly move assembled letters toward targets (spring-like)
  useFrame((state, delta) => {
    setAssemblyLetters((prev) =>
      prev.map((al, i) => {
        const stiffness = 6;
        const damping = 0.85;
        const target = [i * 1.5, 0, 0];
        const cur = al.position;
        const next = [
          cur[0] + (target[0] - cur[0]) * Math.min(1, stiffness * delta) * damping,
          cur[1] + (target[1] - cur[1]) * Math.min(1, stiffness * delta) * damping,
          cur[2] + (target[2] - cur[2]) * Math.min(1, stiffness * delta) * damping,
        ];
        return { ...al, position: next };
      })
    );
  });

  // Validation logic
  useFrame(() => {
    if (assembledWord.length > 0 && assembledWord.length === currentWord.length) {
      if (!isValidated) {
        setValidating(true);
        setTimeout(() => {
          if (assembledWord === currentWord) {
            const points = currentWord.length * 10 + level * 5;
            updateScore(points);
            onScoreUpdate((prev) => prev + points);
            setIsValidated(true);
            setTimeout(() => {
              onLevelComplete();
            }, 1200);
          } else {
            setAssemblyLetters([]);
            clearAssembly();
            const returnedLetters = assemblyLetters.map((al) => ({
              id: al.id,
              letter: al.letter,
              position: al.originalPosition,
              originalPosition: al.originalPosition,
            }));
            setLetters((prev) => [...prev, ...returnedLetters]);
          }
          setValidating(false);
        }, 700);
      }
    }
  });

  return (
    <>
      {sparkles.map((s) => (
        <Sparkle key={s.id} position={s.position} />
      ))}
      {/* Hand cursor */}
      <HandCursor />

      {/* Delete Zone */}
      {assembledWord.length > 0 && (
        <DeleteZone 
          dwellProgress={hoveredLetter?.id === 'delete-zone' ? dwellProgress : 0} 
        />
      )}

      {/* Available letters */}
      {letters.map((letterObj) => (
        <Letter
          key={letterObj.id}
          letter={letterObj.letter}
          position={letterObj.position}
          hovered={hoveredLetter?.id === letterObj.id}
          isSelected={false}
          isInAssembly={false}
          theme={theme}
          dwellProgress={hoveredLetter?.id === letterObj.id ? dwellProgress : 0}
        />
      ))}

      {/* Assembly zone */}
      <AssemblyZone>
        {assemblyLetters.map((letterObj, index) => (
          <Letter
            key={`assembly-${letterObj.id}`}
            letter={letterObj.letter}
            position={letterObj.position || [index * 1.5, 0, 0]}
            hovered={false}
            isSelected={false}
            isInAssembly={true}
          />
        ))}
      </AssemblyZone>

      {/* Success particles effect (unchanged) */}
      {isValidated && (
        <group>
          {[...Array(20)].map((_, i) => (
            <mesh
              key={i}
              position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10]}
            >
              <sphereGeometry args={[0.05]} />
              <meshStandardMaterial color="#f1c40f" emissive="#f39c12" emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
};

export default GameScene;
