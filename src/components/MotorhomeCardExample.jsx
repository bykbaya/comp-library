import React from 'react';
import MotorhomeCard from './MotorhomeCard';

// Simple usage example - can be copy-pasted anywhere
const SimpleExample = () => {
  return (
    <div style={{ 
      padding: '40px', 
      background: '#f5f7fa', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <MotorhomeCard
        imageUrl="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
        imageAlt="Mercedes Sprinter motorhome in scenic setting"
        seatingOptions="2-5 opt."
        sleepingOptions="4-6 opt."
        interiorSpace="134 FT³"
        modelName="XL FLEX 22'' (22')"
        priceFrom="prices from"
        price="$89,900"
        modelYear="2025"
        onCardClick={() => alert('Card clicked! Navigate to detail page.')}
        onDataSheetClick={() => alert('Data sheet download requested!')}
      />
    </div>
  );
};

export default SimpleExample;

/*
USAGE EXAMPLES:

1. Basic Usage:
<MotorhomeCard
  imageUrl="path/to/image.jpg"
  imageAlt="Alt text for accessibility"
  modelName="Model Name"
  price="$99,000"
  onCardClick={() => navigate('/details')}
  onDataSheetClick={() => downloadPDF()}
/>

2. With Custom Specs:
<MotorhomeCard
  imageUrl="path/to/image.jpg"
  imageAlt="Alt text"
  seatingOptions="2-4 opt."
  sleepingOptions="2-4 opt."
  interiorSpace="98 FT³"
  modelName="COMPACT 19'' (19')"
  price="$76,500"
  modelYear="2024"
  onCardClick={handleCardClick}
  onDataSheetClick={handleDataSheet}
/>

3. Minimal Props (uses defaults):
<MotorhomeCard
  imageUrl="path/to/image.jpg"
  imageAlt="Alt text"
  modelName="Custom Model"
  price="$120,000"
/>

4. With Custom Styling:
<MotorhomeCard
  imageUrl="path/to/image.jpg"
  imageAlt="Alt text"
  modelName="Premium Model"
  price="$150,000"
  className="custom-card-style"
/>

PROPS REFERENCE:
- imageUrl (required): String - URL to the motorhome image
- imageAlt (required): String - Alt text for accessibility
- seatingOptions: String - Default: "2-5 opt."
- sleepingOptions: String - Default: "4-6 opt."
- interiorSpace: String - Default: "134 FT³"
- modelName: String - Default: "XL FLEX 22'' (22')"
- priceFrom: String - Default: "prices from"
- price: String - Default: "$89,900"
- modelYear: String - Default: "2025"
- onCardClick: Function - Called when card is clicked
- onDataSheetClick: Function - Called when data sheet button is clicked
- className: String - Additional CSS classes

FEATURES:
✓ Fully responsive design
✓ Accessibility compliant (WCAG 2.1)
✓ Keyboard navigation support
✓ High contrast mode support
✓ Reduced motion support
✓ Custom SVG cutout design
✓ Smooth hover animations
✓ Touch-friendly on mobile
✓ Semantic HTML structure
✓ Screen reader optimized
*/
