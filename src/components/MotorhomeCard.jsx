import React from 'react';
import './MotorhomeCard.css';

const MotorhomeCard = ({
  imageUrl,
  imageAlt,
  seatingOptions = "2-5 opt.",
  sleepingOptions = "4-6 opt.",
  interiorSpace = "134 FT³",
  modelName = "XL FLEX 22'' (22')",
  priceFrom = "prices from",
  price = "$89,900",
  modelYear = "2025",
  onCardClick,
  onDataSheetClick,
  className = ""
}) => {
  const handleCardClick = (e) => {
    if (onCardClick) {
      onCardClick(e);
    }
  };

  const handleDataSheetClick = (e) => {
    e.stopPropagation();
    if (onDataSheetClick) {
      onDataSheetClick(e);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(e);
    }
  };

  return (
    <div 
      className={`motorhome-card ${className}`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${modelName}`}
    >
      {/* SVG Cutout Background */}
      <div className="card-cutout-bg">
        <svg 
          className="cutout-svg" 
          viewBox="0 0 470 300" 
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="cardClipPath">
              <path d="M0,20 C0,9 9,0 20,0 L80,0 C90,0 100,10 110,25 C120,40 130,50 140,45 C150,40 160,30 170,25 C180,20 190,20 200,20 L450,20 C460,20 470,30 470,40 L470,280 C470,290 460,300 450,300 L20,300 C9,300 0,290 0,280 Z"/>
            </clipPath>
          </defs>
        </svg>
      </div>

      {/* Main Card Content */}
      <div className="card-content">
        {/* Image Section */}
        <div className="image-section">
          <img 
            src={imageUrl} 
            alt={imageAlt}
            className="motorhome-image"
          />
        </div>

        {/* Specs Grid */}
        <div className="specs-grid">
          <div className="spec-item">
            <svg className="spec-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 18v3h3v-3h10v3h3v-3h2v-3H2v3h2zM19 10h3v3H2v-3h3V6h14v4zM6 8v2h12V8H6z" fill="currentColor"/>
            </svg>
            <span className="spec-text">{seatingOptions}</span>
          </div>
          
          <div className="spec-item">
            <svg className="spec-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 14c1.66 0 3-1.34 3-3S8.66 8 7 8s-3 1.34-3 3 1.34 3 3 3zm0-4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM19 7h-8v7H3V6H1v11h2v3h2v-3h12v3h2v-3h2V7z" fill="currentColor"/>
            </svg>
            <span className="spec-text">{sleepingOptions}</span>
          </div>
          
          <div className="spec-item">
            <svg className="spec-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
            </svg>
            <span className="spec-text">{interiorSpace}</span>
          </div>
        </div>

        {/* Model & Pricing Section */}
        <div className="model-pricing">
          <h3 className="model-name">{modelName}</h3>
          <div className="pricing-info">
            <span className="price-from">{priceFrom}</span>
            <span className="price">{price}</span>
            <span className="model-year">{modelYear}</span>
          </div>
        </div>

        {/* Call to Action Button */}
        <button 
          className="data-sheet-btn"
          onClick={handleDataSheetClick}
          aria-label={`Download data sheet for ${modelName}`}
        >
          <span>DATA SHEET</span>
          <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MotorhomeCard;
