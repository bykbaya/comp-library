import React from 'react';
import './cardTransition.css';

// Reusable card transition component mirroring the provided HTML/CSS.
// Props:
// - items: Array<{ 
//     title: string; 
//     slogan: string; 
//     currentPrice: string; 
//     oldPrice?: string; 
//     posterUrl: string; 
//     alt?: string;
//     link?: string;
//   }>
// - className?: string
// - onBuy?: (item) => void
export default function CardTransition({ items, className = '', onBuy }) {
  const defaultItems = [
    {
      title: 'Blade Runner 2049',
      slogan: 'More human than human is our motto.',
      currentPrice: '$28.00',
      oldPrice: '$44.99',
      posterUrl: 'https://i.ibb.co/ThPNnzM/blade-runner.jpg',
      alt: 'Blade Runner 2049 poster',
      link: '#'
    },
    {
      title: 'Justice League',
      slogan: 'You can\'t save the world alone.',
      currentPrice: '$20.75',
      oldPrice: '$40.99',
      posterUrl: 'https://i.ibb.co/Zd51z5c/justice-league.jpg',
      alt: 'Justice League poster',
      link: '#'
    }
  ];

  const data = Array.isArray(items) && items.length > 0 ? items : defaultItems;

  const handleBuy = (item) => {
    if (typeof onBuy === 'function') {
      onBuy(item);
    } else {
      alert(`Buying: ${item.title} for ${item.currentPrice}`);
    }
  };

  return (
    <div className={`hero-container ${className}`.trim()}>
      {data.map((item, idx) => (
        <div key={idx} className="main-container">
          <div className="poster-container">
            <a href={item.link || '#'}>
              <img 
                src={item.posterUrl} 
                className="poster" 
                alt={item.alt || item.title}
              />
            </a>
          </div>
          <div className="ticket-container">
            <div className="ticket__content">
              <h4 className="ticket__movie-title">{item.title}</h4>
              <p className="ticket__movie-slogan">{item.slogan}</p>
              <p className="ticket__current-price">{item.currentPrice}</p>
              {item.oldPrice && (
                <p className="ticket__old-price">{item.oldPrice}</p>
              )}
              <button 
                className="ticket__buy-btn"
                onClick={() => handleBuy(item)}
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
