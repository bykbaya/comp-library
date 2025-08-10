import React from 'react';
import { MagicCardExamples } from './components/MagicCardExamples';

const ExamplesPage = () => {
  return (
    <div style={{ 
      width: '100vw', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
      overflow: 'auto'
    }}>
      <MagicCardExamples />
    </div>
  );
};

export default ExamplesPage;
