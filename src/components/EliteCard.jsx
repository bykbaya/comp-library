import React, { useState, useEffect } from 'react';
import './EliteCard.css';

const EliteCard = ({
  title = "Exclusive Experience",
  subtitle = "Premium Collection",
  price = "$5,999",
  description = "Curated for discerning clientele seeking the pinnacle of luxury and sophistication.",
  features = [
    "Bespoke Service",
    "Private Concierge",
    "Limited Edition",
    "Lifetime Access"
  ],
  badge = "Elite",
  imageUrl = "https://images.unsplash.com/photo-1544077960-604201fe74bc?w=800&h=1200&fit=crop",
  onCTAClick = null,
  ctaText = "Reserve Now",
  accentColor = "#d4af37",
  showParticles = true
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!showParticles) return;
    
    // Generate random particles
    const newParticles = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 15
    }));
    setParticles(newParticles);
  }, [showParticles]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <div 
      className={`elite-card ${isHovered ? 'elite-card--hovered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        '--accent-color': accentColor,
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`
      }}
    >
      {/* Animated gradient overlay following cursor */}
      <div className="elite-card__glow" />
      
      {/* Floating particles */}
      {showParticles && (
        <div className="elite-card__particles">
          {particles.map(particle => (
            <div
              key={particle.id}
              className="elite-card__particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Background image with parallax */}
      <div className="elite-card__bg">
        <img src={imageUrl} alt={title} />
        <div className="elite-card__bg-overlay" />
      </div>

      {/* Badge */}
      <div className="elite-card__badge">
        <svg className="elite-card__badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
        <span>{badge}</span>
      </div>

      {/* Content */}
      <div className="elite-card__content">
        {/* Top section */}
        <div className="elite-card__header">
          <div className="elite-card__header-line" />
          <h3 className="elite-card__subtitle">{subtitle}</h3>
          <h2 className="elite-card__title">{title}</h2>
          <div className="elite-card__price">
            <span className="elite-card__price-label">From</span>
            <span className="elite-card__price-value">{price}</span>
          </div>
        </div>

        {/* Description */}
        <p className="elite-card__description">{description}</p>

        {/* Features grid */}
        <div className="elite-card__features">
          {features.map((feature, index) => (
            <div key={index} className="elite-card__feature">
              <svg className="elite-card__feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button 
          className="elite-card__cta"
          onClick={onCTAClick}
        >
          <span>{ctaText}</span>
          <svg className="elite-card__cta-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>

        {/* Decorative elements */}
        <div className="elite-card__decorative-corner elite-card__decorative-corner--tl" />
        <div className="elite-card__decorative-corner elite-card__decorative-corner--br" />
      </div>

      {/* Shine effect */}
      <div className="elite-card__shine" />
    </div>
  );
};

export default EliteCard;
