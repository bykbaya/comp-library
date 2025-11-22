import React, { useEffect, useState } from 'react';
import './bookSlider.scss';

// A reusable page component that mirrors the provided bookSlider HTML/CSS
// Animated book page turning effect powered by CSS animations
const BookSlider = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // Random images for the book pages
  const images = [
    'https://picsum.photos/420/300?random=1',
    'https://picsum.photos/420/300?random=2',
    'https://picsum.photos/420/300?random=3',
    'https://picsum.photos/420/300?random=4',
    'https://picsum.photos/420/300?random=5',
    'https://picsum.photos/420/300?random=6'
  ];

  useEffect(() => {
    // Preload images for smooth animation
    const preloadImages = async () => {
      const imagePromises = images.map((src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = src;
        });
      });

      try {
        await Promise.all(imagePromises);
        setIsLoaded(true);
      } catch (error) {
        console.warn('Some images failed to load:', error);
        setIsLoaded(true); // Continue anyway
      }
    };

    preloadImages();
  }, []);

  return (
    <div className="book-slider-wrapper">
      {/* Image preloader */}
      <div className="imgLoader"></div>
      
      <div className="container">
        <h1 className="title">
          Turning pages<br />with css
        </h1>

        <div className="credit">
          * Images loaded randomly from Picsum.photos
        </div>

        <div className="book">
          {/* Gap between pages */}
          <div className="gap"></div>
          
          {/* Static pages */}
          <div className="pages">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="page"></div>
            ))}
          </div>
          
          {/* Animated flip pages */}
          <div className="flips">
            <div className="flip flip1">
              <div className="flip flip2">
                <div className="flip flip3">
                  <div className="flip flip4">
                    <div className="flip flip5">
                      <div className="flip flip6">
                        <div className="flip flip7"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Twitter link (optional, can be removed if not needed) */}
      <a 
        href="https://twitter.com/amit_sheen" 
        className="twitterLink" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <img 
          src="https://assets.codepen.io/1948355/twitterLogo2.png" 
          alt="Twitter"
        />
      </a>
    </div>
  );
};

export default BookSlider;
