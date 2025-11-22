import React from 'react';
import CardTransition from './CardTransition';

export default function CardTransitionDemo() {
  // Example movie data
  const movieItems = [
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
    },
    {
      title: 'The Matrix',
      slogan: 'Welcome to the real world.',
      currentPrice: '$24.99',
      oldPrice: '$39.99',
      posterUrl: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
      alt: 'The Matrix poster',
      link: '#'
    }
  ];

  const handleBuy = (item) => {
    console.log('Buying item:', item);
    alert(`Added "${item.title}" to cart for ${item.currentPrice}!`);
  };

  return (
    <div style={{ 
      background: '#457fb4', 
      minHeight: '100vh', 
      padding: '20px',
      fontFamily: '"Roboto", sans-serif'
    }}>
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '40px',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
          Card Transition Demo
        </h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>
          Hover over the movie posters to see the transition effect
        </p>
      </div>
      
      <CardTransition 
        items={movieItems}
        onBuy={handleBuy}
      />
    </div>
  );
}
