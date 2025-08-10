import React, { useState, useEffect, useRef } from 'react';
import './WalletCard.css';

const WalletCard = ({ 
  frontCard, 
  backCard, 
  onExpand, 
  onCollapse,
  initialExpanded = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef(null);

  const handleCardClick = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    const newState = !isExpanded;
    setIsExpanded(newState);
    
    // Call callbacks
    if (newState && onExpand) {
      onExpand();
    } else if (!newState && onCollapse) {
      onCollapse();
    }
    
    // Reset animation flag after transition completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const handleAvatarClick = () => {
    if (isAnimating || !isExpanded) return;
    
    // On mobile, clicking the avatar bubble should close the card
    setIsAnimating(true);
    setIsExpanded(false);
    
    if (onCollapse) {
      onCollapse();
    }
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  // Prevent scroll when expanded
  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.height = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.height = 'auto';
    };
  }, [isExpanded]);

  return (
    <div className="wallet-card-container">
      <div 
        className={`wallet-card ${isExpanded ? 'expanded' : 'collapsed'} ${isAnimating ? 'animating' : ''}`}
        ref={cardRef}
      >
        {/* Front card (becomes avatar bubble when expanded) */}
        <div 
          className={`front-card ${isExpanded ? 'as-header' : ''}`}
          onClick={isExpanded ? handleAvatarClick : handleCardClick}
        >
          <div className="space-control-front">
            {frontCard}
          </div>
        </div>
        
        {/* Back card (details that slide up from bottom) */}
        <div className={`back-card ${isExpanded ? 'visible' : 'hidden'}`}>
          <div className="space-control-details">
            {backCard}
          </div>
        </div>
        
        {/* Close button when expanded */}
        {isExpanded && (
          <button 
            className="close-button"
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            aria-label="Close details"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

// Reusable Space Control Panel with wallet animation
const SpaceWalletCard = () => {
  const [temperature, setTemperature] = useState(37);
  const [humidity, setHumidity] = useState(61);
  const [timer, setTimer] = useState(false);
  const [lightStatus, setLightStatus] = useState(false);
  const [acStatus, setAcStatus] = useState(true);
  const [musicStatus, setMusicStatus] = useState(false);
  const [particles, setParticles] = useState([]);

  // Initialize particles for space background
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.6 + 0.2
      });
    }
    setParticles(newParticles);
  }, []);

  // Animate particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        y: particle.y > 100 ? -5 : particle.y + particle.speed,
        opacity: Math.sin(Date.now() * 0.001 + particle.id) * 0.2 + 0.5
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Simulate environmental data changes
  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature(prev => {
        const change = (Math.random() - 0.5) * 1;
        return Math.max(20, Math.min(45, prev + change));
      });
      setHumidity(prev => {
        const change = (Math.random() - 0.5) * 2;
        return Math.max(30, Math.min(80, prev + change));
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const toggleControl = (type) => {
    switch (type) {
      case 'light':
        setLightStatus(!lightStatus);
        break;
      case 'ac':
        setAcStatus(!acStatus);
        break;
      case 'music':
        setMusicStatus(!musicStatus);
        break;
      case 'timer':
        setTimer(!timer);
        break;
      default:
        break;
    }
  };

  // Front card content (main view)
  const frontCardContent = (
    <div className="space-control-front">
      {/* Animated background particles */}
      <div className="particles-container">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity
            }}
          />
        ))}
      </div>

      {/* Camera icon */}
      <div className="camera-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 15.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97c0-.33-.03-.65-.07-.97l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.32-.07.65-.07.97c0 .33.03.65.07.97L2.46 14.6c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.31.61.22l2.49-1c.52.39 1.06.73 1.69.98l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.25 1.17-.59 1.69-.98l2.49 1c.22.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.63Z"/>
        </svg>
      </div>

      {/* Main astronaut section */}
      <div className="astronaut-section">
        <div className="astronaut-container">
          <div className="astronaut">
            {/* Astronaut helmet */}
            <div className="helmet">
              <div className="helmet-glass">
                <div className="reflection"></div>
              </div>
              <div className="helmet-rim"></div>
            </div>
            
            {/* Astronaut body */}
            <div className="astronaut-body">
              <div className="chest-panel"></div>
              <div className="arm left-arm">
                <div className="hand">
                  {/* Magnifying glass */}
                  <div className="magnifying-glass">
                    <div className="glass-lens"></div>
                    <div className="glass-handle"></div>
                  </div>
                </div>
              </div>
              <div className="arm right-arm"></div>
            </div>
          </div>
        </div>

        {/* Planet/object being examined */}
        <div className="examined-object">
          <div className="planet"></div>
        </div>
      </div>

      {/* Environmental readings */}
      <div className="environmental-data">
        <div className="data-row">
          <div className="data-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M15 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0m-3 5a3 3 0 0 1-3-3c0-.59.2-1.14.53-1.58L9 14V5a3 3 0 0 1 6 0v9l-.53-.42c.33.44.53.99.53 1.58a3 3 0 0 1-3 3Z"/>
            </svg>
          </div>
          <span className="data-label">Temperature</span>
          <span className="data-value">{Math.round(temperature)} °C</span>
        </div>

        <div className="data-row">
          <div className="data-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M16.2,16.2L11,13V7H12.5V12.2L17,15.4L16.2,16.2Z"/>
            </svg>
          </div>
          <span className="data-label">Humidity</span>
          <span className="data-value">{Math.round(humidity)} %</span>
        </div>

        <div className="data-row">
          <div className="data-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z"/>
            </svg>
          </div>
          <span className="data-label">Timer</span>
          <span className="data-value">{timer ? 'ON' : 'OFF'}</span>
        </div>
      </div>

      {/* Control buttons */}
      <div className="control-buttons">
        <button 
          className={`control-btn ${lightStatus ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleControl('light');
          }}
        >
          <div className="btn-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,10.68 7.89,12.14 9.24,13L9,13V16H15V13L14.76,13C16.11,12.14 17,10.68 17,9A5,5 0 0,0 12,4Z"/>
            </svg>
          </div>
          <span className="btn-status">{lightStatus ? 'ON' : 'OFF'}</span>
        </button>

        <button 
          className={`control-btn ${acStatus ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleControl('ac');
          }}
        >
          <div className="btn-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.59,0.66C8.93,-1.15 11.47,1.06 12.04,4.5C12.47,4.5 12.89,4.62 13.27,4.84C13.79,4.24 14.25,3.42 14.07,2.5C13.65,0.35 16.06,-1.39 18.35,1.58C20.16,3.92 17.95,6.46 14.5,7.03C14.5,7.46 14.38,7.88 14.16,8.26C14.76,8.78 15.58,9.24 16.5,9.06C18.63,8.64 20.38,11.04 17.41,13.34C15.07,15.15 12.53,12.94 11.96,9.5C11.53,9.5 11.11,9.38 10.73,9.16C10.21,9.76 9.75,10.58 9.93,11.5C10.35,13.65 7.94,15.39 5.65,12.42C3.84,10.07 6.05,7.53 9.5,6.97C9.5,6.54 9.62,6.12 9.84,5.74C9.24,5.22 8.42,4.76 7.5,4.94C5.37,5.36 3.62,2.96 6.59,0.66M5,16H7A2,2 0 0,1 9,18V24H7V22H5V24H3V18A2,2 0 0,1 5,16M5,18V20H7V18H5M13.93,16H15.93L18.43,24H16.43L15.93,22.5H13.93L13.43,24H11.43L13.93,16M14.63,20.5H15.23L14.93,19.5L14.63,20.5Z"/>
            </svg>
          </div>
          <span className="btn-status">{acStatus ? 'ON' : 'OFF'}</span>
        </button>

        <button 
          className={`control-btn ${musicStatus ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleControl('music');
          }}
        >
          <div className="btn-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12,3V13.55C11.41,13.21 10.73,13 10,13A4,4 0 0,0 6,17A4,4 0 0,0 10,21A4,4 0 0,0 14,17V7H18V3H12Z"/>
            </svg>
          </div>
          <span className="btn-status">{musicStatus ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <div className="tap-hint">
        <span>Tap to expand</span>
      </div>
    </div>
  );

  // Back card content (detailed view)
  const backCardContent = (
    <div className="space-control-details">
      <div className="details-content">
        <h2>System Details</h2>
        
        <div className="detail-section">
          <h3>Environmental Monitoring</h3>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Temperature Range:</label>
              <span>20°C - 45°C</span>
            </div>
            <div className="detail-item">
              <label>Humidity Range:</label>
              <span>30% - 80%</span>
            </div>
            <div className="detail-item">
              <label>Last Updated:</label>
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
            <div className="detail-item">
              <label>Status:</label>
              <span className="status-active">Active</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Device Controls</h3>
          <div className="device-list">
            <div className="device-item">
              <div className="device-info">
                <span className="device-name">Smart Lighting</span>
                <span className="device-location">Living Room</span>
              </div>
              <div className={`device-status ${lightStatus ? 'on' : 'off'}`}>
                {lightStatus ? 'ON' : 'OFF'}
              </div>
            </div>
            <div className="device-item">
              <div className="device-info">
                <span className="device-name">Air Conditioning</span>
                <span className="device-location">Bedroom</span>
              </div>
              <div className={`device-status ${acStatus ? 'on' : 'off'}`}>
                {acStatus ? 'ON' : 'OFF'}
              </div>
            </div>
            <div className="device-item">
              <div className="device-info">
                <span className="device-name">Audio System</span>
                <span className="device-location">Kitchen</span>
              </div>
              <div className={`device-status ${musicStatus ? 'on' : 'off'}`}>
                {musicStatus ? 'ON' : 'OFF'}
              </div>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h3>Space Station Stats</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🚀</div>
              <div className="stat-value">24/7</div>
              <div className="stat-label">Active Monitoring</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌍</div>
              <div className="stat-value">408km</div>
              <div className="stat-label">Orbital Altitude</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-value">98%</div>
              <div className="stat-label">System Efficiency</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <WalletCard 
      frontCard={frontCardContent}
      backCard={backCardContent}
      onExpand={() => console.log('Card expanded')}
      onCollapse={() => console.log('Card collapsed')}
    />
  );
};

export { WalletCard, SpaceWalletCard };
export default SpaceWalletCard;
