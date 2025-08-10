import React, { useRef, useMemo } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import * as THREE from 'three';
import CosmicRobotHeroSection from './Arobot';
import ExamplesPage from './ExamplesPage';
import Coin from './Coin';
import EducationalGame from './components/EducationalGame';
import GameScene from './components/GameScene';
import GameUI from './components/GameUI';
import HandTracker from './components/HandTracker';
import MouseHandTracker from './components/MouseHandTracker';
import SpaceControlPanel from './components/SpaceControlPanel';
import WalletCard from './components/WalletCard';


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

export default function App() {
  return (
    <>
      {/* Navigation menu */}
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: '#333' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
        <Link to="/examples" style={{ color: '#fff', textDecoration: 'none' }}>Examples</Link>
        <Link to="/coin" style={{ color: '#fff', textDecoration: 'none' }}>Coin</Link>
        {/* Links to individual example components */}
        <Link to="/educational-game" style={{ color: '#fff', textDecoration: 'none' }}>Educational Game</Link>
        <Link to="/game-scene" style={{ color: '#fff', textDecoration: 'none' }}>Game Scene</Link>
        <Link to="/game-ui" style={{ color: '#fff', textDecoration: 'none' }}>Game UI</Link>
        <Link to="/hand-tracker" style={{ color: '#fff', textDecoration: 'none' }}>Hand Tracker</Link>
        <Link to="/mouse-hand-tracker" style={{ color: '#fff', textDecoration: 'none' }}>Mouse Hand Tracker</Link>
        <Link to="/space-control-panel" style={{ color: '#fff', textDecoration: 'none' }}>Space Control Panel</Link>
        <Link to="/wallet-card" style={{ color: '#fff', textDecoration: 'none' }}>Wallet Card</Link>
      </nav>
      <div style={{ padding: '1rem' }}>
        {/* Define routes */}
        <Routes>
          <Route path="/" element={<CosmicRobotHeroSection />} />
          <Route path="/examples" element={<ExamplesPage />} />
          <Route path="/coin" element={<Coin />} />
          {/* Routes for individual components */}
          <Route path="/educational-game" element={<EducationalGame />} />
          <Route path="/game-scene" element={<GameScene />} />
          <Route path="/game-ui" element={<GameUI />} />
          <Route path="/hand-tracker" element={<HandTracker />} />
          <Route path="/mouse-hand-tracker" element={<MouseHandTracker />} />
          <Route path="/space-control-panel" element={<SpaceControlPanel />} />
          <Route path="/wallet-card" element={<WalletCard />} />
        </Routes>
      </div>
    </>
  );
}


