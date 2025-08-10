import React, { useRef, useMemo } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import { OrbitControls, Points, Sphere, Cylinder } from '@react-three/drei';
// import { create } from 'zustand';
import * as THREE from 'three';
import CosmicRobotHeroSection from './Arobot';


// // Zustand store for state management
// const useStore = create((set) => ({
//   floating: true,
//   toggleFloating: () => set((state) => ({ floating: !state.floating })),
// }));

// function Robot(props) {
//   const group = useRef();
//   const { floating } = useStore();

//   useFrame((state) => {
//     if (floating && group.current) {
//       const t = state.clock.getElapsedTime();
//       group.current.position.y = Math.sin(t * 0.7) * 0.15 + 1.5;
//     }
//   });

//   return (
//     <group ref={group} {...props}>
//       <Sphere args={[0.5, 32, 32]} position={[0, 0, 0]}>
//         <meshStandardMaterial color="silver" roughness={0.3} metalness={0.8} />
//       </Sphere>
//       <Sphere args={[0.3, 32, 32]} position={[0, 0.7, 0]}>
//         <meshStandardMaterial color="lightskyblue" roughness={0.5} metalness={0.6} />
//       </Sphere>
//       <Cylinder args={[0.08, 0.08, 0.6, 16]} position={[-0.3, -0.1, 0.3]} rotation={[0, 0, -Math.PI / 6]}>
//         <meshStandardMaterial color="silver" roughness={0.3} metalness={0.8} />
//       </Cylinder>
//       <Cylinder args={[0.08, 0.08, 0.6, 16]} position={[0.3, -0.1, 0.3]} rotation={[0, 0, Math.PI / 6]}>
//         <meshStandardMaterial color="silver" roughness={0.3} metalness={0.8} />
//       </Cylinder>
//     </group>
//   );
// }

// function GlowingWaves() {
//   const pointsRef = useRef();
//   const positions = useMemo(() => {
//     const temp = new Float32Array(1500);
//     for (let i = 0; i < 1500; i++) {
//       temp[i] = Math.random() * 2 - 1;
//     }
//     return temp;
//   }, []);

//   return (
//     <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
//       <pointsMaterial
//         transparent
//         color="#00ffff"
//         size={0.08}
//         sizeAttenuation={true}
//         depthWrite={false}
//         blending={THREE.AdditiveBlending}
//       />
//     </Points>
//   );
// }

// function Scene() {
//   return (
//     <>
//       <ambientLight intensity={0.4} />
//       <directionalLight position={[5, 10, 7]} intensity={1.0} />
//       <Robot position={[0, 1.5, 0]} />
//       <GlowingWaves />
//       <OrbitControls enablePan={false} enableZoom={true} autoRotate autoRotateSpeed={0.5} />
//     </>
//   );
// }

import React, { useState } from 'react';
import CosmicRobotHeroSection from './Arobot';
import ExamplesPage from './ExamplesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('main'); // 'main' ou 'examples'

  return (
    <div className="w-full h-screen">
      {/* Navigation Bar */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={() => setCurrentPage('main')}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            color: currentPage === 'main' ? '#000' : '#fff',
            backgroundColor: currentPage === 'main' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.5)',
            border: '1px solid white',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: currentPage === 'main' ? 'bold' : 'normal'
          }}
        >
          Main Scene
        </button>
        <button
          onClick={() => setCurrentPage('examples')}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            color: currentPage === 'examples' ? '#000' : '#fff',
            backgroundColor: currentPage === 'examples' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.5)',
            border: '1px solid white',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: currentPage === 'examples' ? 'bold' : 'normal'
          }}
        >
          Examples
        </button>
      </div>

      {/* Content */}
      {currentPage === 'main' ? (
        <CosmicRobotHeroSection />
      ) : (
        <ExamplesPage />
      )}
    </div>
  );
}


