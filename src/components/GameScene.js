import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, Center, RoundedBox, Environment, Float } from '@react-three/drei';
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
      ref.current.rotation.x += delta * 5;
      ref.current.rotation.y += delta * 5;
    }
  });

  return life > 0 ? (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.15, 0]} />
      <meshStandardMaterial color="#ffd700" emissive="#ffaa00" emissiveIntensity={2} toneMapped={false} />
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
    if (!isInAssembly) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime + position[0]) * 0.05;
    }

    // Scale feedback
    const target = isInAssembly ? 1.0 : isSelected ? 1.25 : hovered ? 1.15 : 1.0;
    const s = meshRef.current.scale.x + (target - meshRef.current.scale.x) * Math.min(1, 8 * delta);
    meshRef.current.scale.setScalar(s);

    // Hover ring pulse
    if (ringRef.current) {
      ringRef.current.visible = hovered && !isInAssembly;
      if (hovered) {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.1;
        ringRef.current.scale.set(pulse, pulse, pulse);
        ringRef.current.rotation.z -= delta;
      }
    }

    // Dwell progress ring
    if (progressRingRef.current) {
      progressRingRef.current.visible = hovered && !isInAssembly && dwellProgress > 0;
      if (hovered && dwellProgress > 0) {
        const angle = (dwellProgress / 100) * Math.PI * 2;
        progressRingRef.current.geometry.dispose();
        progressRingRef.current.geometry = new THREE.RingGeometry(1.2, 1.35, 64, 1, 0, angle);
        progressRingRef.current.rotation.z = -Math.PI / 2;
      }
    }
  });

  return (
    <Center ref={meshRef} position={position}>
      <group>
        {/* Card background - Glassy look */}
        <RoundedBox args={[1.5, 1.5, 0.3]} radius={0.2} smoothness={4}>
          <meshPhysicalMaterial
            color={isSelected ? '#ff6b6b' : hovered ? hoverColor : '#ffffff'}
            transmission={0.6}
            thickness={0.5}
            roughness={0.1}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </RoundedBox>

        {/* Border/Edge */}
        <RoundedBox args={[1.55, 1.55, 0.28]} radius={0.2} smoothness={4}>
          <meshStandardMaterial color={hoverColor} wireframe={false} transparent opacity={0.3} />
        </RoundedBox>

        {/* Hover ring */}
        <mesh ref={ringRef} position={[0, 0, 0.2]}>
          <ringGeometry args={[1.0, 1.1, 64]} />
          <meshBasicMaterial color={hoverColor} transparent opacity={0.8} side={THREE.DoubleSide} />
        </mesh>

        {/* Dwell progress ring */}
        <mesh ref={progressRingRef} position={[0, 0, 0.22]}>
          <ringGeometry args={[1.2, 1.35, 64]} />
          <meshBasicMaterial color="#00ff00" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>

        {/* Letter */}
        <Text
          fontSize={0.8}
          color="#1a1a1a" // Dark text for better contrast
          anchorX="center"
          anchorY="middle"
          position={[0, 0, 0.21]}
        >
          {letter}
        </Text>
      </group>
    </Center>
  );
};

// Assembly zone component
const AssemblyZone = ({ children }) => {
  return (
    <group position={[0, -3, 0]}>
      <mesh position={[0, 0, -0.5]}>
        <boxGeometry args={[8, 1.5, 0.5]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>
      {/* Slots visual */}
      <group position={[-3, 0, 0]}>
        {/* Markers for where letters go */}
        {[0, 1.5, 3, 4.5, 6].map(x => (
          <mesh key={x} position={[x, 0, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.2, 1.2]} />
            <meshBasicMaterial color="white" transparent opacity={0.1} />
          </mesh>
        ))}
      </group>
      <group position={[-3, 0, 0]}>{children}</group>
    </group>
  );
};

// Delete zone component
const DeleteZone = ({ onDelete, dwellProgress = 0 }) => {
  const meshRef = useRef();
  const progressRingRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.05;
      meshRef.current.scale.set(scale, scale, scale);
    }

    // Update progress ring
    if (progressRingRef.current) {
      progressRingRef.current.visible = dwellProgress > 0;
      if (dwellProgress > 0) {
        const angle = (dwellProgress / 100) * Math.PI * 2;
        progressRingRef.current.geometry.dispose();
        progressRingRef.current.geometry = new THREE.RingGeometry(1.1, 1.3, 64, 1, 0, angle);
        progressRingRef.current.rotation.z = -Math.PI / 2;
      }
    }
  });

  return (
    <group position={[0, -5, 0]}>
      <mesh ref={meshRef}>
        <capsuleGeometry args={[0.5, 2, 4, 8]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ff4757" emissive="#ff4757" emissiveIntensity={0.4} />
      </mesh>
      {/* Progress ring for delete */}
      <mesh ref={progressRingRef} position={[0, 0, 0.6]}>
        <ringGeometry args={[1.1, 1.3, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <Text fontSize={0.4} color="white" anchorX="center" anchorY="middle" position={[0, 0, 0.6]}>
        DELETE
      </Text>
    </group>
  );
};

// Hand cursor
const HandCursor = () => {
  const groupRef = useRef();
  const { getFingerTipPosition, isHandDetected } = useGame();

  useFrame(() => {
    const fingerPos = getFingerTipPosition();
    if (groupRef.current) {
      if (fingerPos) {
        // Smooth lerp could be added here for even smoother cursor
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
        <sphereGeometry args={[0.15]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={1} transparent opacity={0.8} />
      </mesh>
      <pointLight color="#00ff00" intensity={2} distance={3} />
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

  const DWELL_TIME = 1200; // Slightly faster selection
  const DELETE_DWELL_TIME = 1000;
  const HOVER_RADIUS = 1.5;

  // Initialize letters for the current word
  useEffect(() => {
    if (currentWord) {
      const wordLetters = currentWord.split('');
      const availableLetters = [...wordLetters];
      const randomLetters = ['X', 'Y', 'Z', 'Q', 'W', 'R', 'T', 'S', 'M', 'P'];
      // Add more distractors for higher levels
      const extraCount = Math.max(3, 8 - wordLetters.length + Math.floor(level / 2));
      const extraLetters = randomLetters.slice(0, extraCount);
      availableLetters.push(...extraLetters);

      const shuffledLetters = availableLetters
        .sort(() => Math.random() - 0.5)
        .map((letter, index) => {
          // Better distribution layout
          const col = index % 4;
          const row = Math.floor(index / 4);
          const pos = [
            (col - 1.5) * 1.6 + (Math.random() - 0.5) * 0.2, // Even tighter horizontal
            row * 1.6 + 0.5 + (Math.random() - 0.5) * 0.2,   // Start lower (0.5 instead of 1.5), tighter vertical
            0,
          ];
          return {
            id: `${letter}-${index}-${Date.now()}`,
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
  }, [currentWord, level, clearAssembly, setHoveredLetter, setHoverStartTime, setDwellProgress]);

  const triggerSparkles = (position) => {
    const newSparkles = Array.from({ length: 8 }, () => ({
      id: Math.random(),
      position: [
        position[0] + (Math.random() - 0.5) * 0.8,
        position[1] + (Math.random() - 0.5) * 0.8,
        position[2] + (Math.random() - 0.5) * 0.8,
      ],
    }));
    setSparkles((s) => [...s, ...newSparkles]);
  };

  // Dwell-time hover detection and selection logic
  useFrame((state, delta) => {
    if (!isHandDetected) {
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
      setHoveredLetter(closestLetter);
      setHoverStartTime(Date.now());
      setDwellProgress(0);
    } else if (!closestLetter && hoveredLetter) {
      // Check if we are hovering delete zone
      const deleteZonePos = [0, -4.5, 0];
      const dx = fingerPos.x - deleteZonePos[0];
      const dy = fingerPos.y - deleteZonePos[1];
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 2.0 && assembledWord.length > 0) {
        if (hoveredLetter?.id !== 'delete-zone') {
          setHoveredLetter({ id: 'delete-zone' });
          setHoverStartTime(Date.now());
          setDwellProgress(0);
        }
      } else {
        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
    } else if (closestLetter && hoveredLetter && closestLetter.id === hoveredLetter.id && hoverStartTime) {
      // Continue hovering the same letter
      const elapsed = Date.now() - hoverStartTime;
      const progress = Math.min(100, (elapsed / DWELL_TIME) * 100);
      setDwellProgress(progress);

      if (progress >= 100) {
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

        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
    } else if (hoveredLetter?.id === 'delete-zone' && hoverStartTime) {
      // Continue hovering delete zone
      const elapsed = Date.now() - hoverStartTime;
      const progress = Math.min(100, (elapsed / DELETE_DWELL_TIME) * 100);
      setDwellProgress(progress);

      if (progress >= 100) {
        removeLastFromAssembly();
        setAssemblyLetters((prev) => prev.slice(0, -1));
        setHoveredLetter(null);
        setHoverStartTime(null);
        setDwellProgress(0);
      }
    }
  });

  // Smoothly move assembled letters toward targets
  useFrame((state, delta) => {
    setAssemblyLetters((prev) =>
      prev.map((al, i) => {
        const stiffness = 8;
        const damping = 0.8;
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
            }, 2000);
          } else {
            // Wrong word - return letters
            const returnedLetters = assemblyLetters.map((al) => ({
              id: al.id,
              letter: al.letter,
              position: al.originalPosition,
              originalPosition: al.originalPosition,
            }));
            setLetters((prev) => [...prev, ...returnedLetters]);
            setAssemblyLetters([]);
            clearAssembly();
          }
          setValidating(false);
        }, 500);
      }
    }
  });

  return (
    <>
      <Environment preset="city" />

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
            theme={theme}
          />
        ))}
      </AssemblyZone>

      {/* Success particles effect */}
      {isValidated && (
        <group>
          {[...Array(50)].map((_, i) => (
            <mesh
              key={i}
              position={[
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 5
              ]}
            >
              <sphereGeometry args={[0.1]} />
              <meshStandardMaterial color="#f1c40f" emissive="#f39c12" emissiveIntensity={2} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
};

export default GameScene;
