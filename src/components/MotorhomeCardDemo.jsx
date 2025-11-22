import React from 'react';
import MotorhomeCard from './MotorhomeCard';
import './MotorhomeCardDemo.css';

const MotorhomeCardDemo = () => {
  // Sample data for multiple cards
  const motorhomeData = [
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
      imageAlt: 'Mercedes Sprinter XL FLEX motorhome in scenic mountain setting',
      seatingOptions: '2-5 opt.',
      sleepingOptions: '4-6 opt.',
      interiorSpace: '134 FT³',
      modelName: 'XL FLEX 22\'\' (22\')',
      priceFrom: 'prices from',
      price: '$89,900',
      modelYear: '2025'
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
      imageAlt: 'Mercedes Sprinter COMPACT motorhome by the lake',
      seatingOptions: '2-4 opt.',
      sleepingOptions: '2-4 opt.',
      interiorSpace: '98 FT³',
      modelName: 'COMPACT 19\'\' (19\')',
      priceFrom: 'prices from',
      price: '$76,500',
      modelYear: '2025'
    },
    {
      id: 3,
      imageUrl: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
      imageAlt: 'Mercedes Sprinter LUXURY motorhome in forest setting',
      seatingOptions: '2-6 opt.',
      sleepingOptions: '4-8 opt.',
      interiorSpace: '156 FT³',
      modelName: 'LUXURY 24\'\' (24\')',
      priceFrom: 'prices from',
      price: '$124,900',
      modelYear: '2025'
    }
  ];

  const handleCardClick = (motorhome) => {
    console.log('Card clicked:', motorhome.modelName);
    // Handle navigation to detail page
  };

  const handleDataSheetClick = (motorhome) => {
    console.log('Data sheet requested for:', motorhome.modelName);
    // Handle data sheet download
  };

  return (
    <div className="motorhome-demo">
      <div className="demo-header">
        <h1>Safari Condo Mercedes Sprinter Collection</h1>
        <p>Discover our premium motorhome models designed for adventure and comfort</p>
      </div>
      
      <div className="cards-grid">
        {motorhomeData.map((motorhome) => (
          <MotorhomeCard
            key={motorhome.id}
            imageUrl={motorhome.imageUrl}
            imageAlt={motorhome.imageAlt}
            seatingOptions={motorhome.seatingOptions}
            sleepingOptions={motorhome.sleepingOptions}
            interiorSpace={motorhome.interiorSpace}
            modelName={motorhome.modelName}
            priceFrom={motorhome.priceFrom}
            price={motorhome.price}
            modelYear={motorhome.modelYear}
            onCardClick={() => handleCardClick(motorhome)}
            onDataSheetClick={() => handleDataSheetClick(motorhome)}
            className="demo-card"
          />
        ))}
      </div>

      <div className="demo-features">
        <h2>Card Features</h2>
        <ul>
          <li>✓ Custom SVG cutout design with organic wave shape</li>
          <li>✓ Fully responsive and accessible</li>
          <li>✓ Interactive hover and focus states</li>
          <li>✓ Keyboard navigation support</li>
          <li>✓ High contrast and reduced motion support</li>
          <li>✓ Reusable with customizable props</li>
          <li>✓ Modern design with smooth animations</li>
        </ul>
      </div>
    </div>
  );
};

export default MotorhomeCardDemo;
