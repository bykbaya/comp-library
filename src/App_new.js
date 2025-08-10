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
