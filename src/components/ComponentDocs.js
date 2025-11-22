// Component Documentation Database
export const componentDocs = {
  'cosmic-robot': {
    name: 'Cosmic Robot 3D',
    description: 'A stunning 3D humanoid robot with meditation pose and Superman transformation animation using Three.js',
    category: '3D & Animation',
    dependencies: ['three', 'react'],
    files: [
      {
        name: 'Arobot.js',
        path: '/src/Arobot.js',
        description: 'Main Three.js scene with robot 3D model and animations'
      },
      {
        name: 'Arobot.css',
        path: '/src/Arobot.css',
        description: 'Elite UI overlay styling with glassmorphic panels'
      }
    ],
    installation: `npm install three react`,
    usage: `import Arobot from './Arobot';

function App() {
  return (
    <div className="App">
      <Arobot />
    </div>
  );
}`,
    features: [
      'Realistic humanoid 3D robot with metallic materials',
      'Yoga lotus meditation pose with breathing animation',
      'Superman flying transformation every 5 seconds',
      'Puzzle disassembly/reformation effect',
      'Starfield background with 2000+ stars',
      'Dynamic lighting with glow effects',
      'Responsive camera orbit',
      'Elite UI overlay with specs panel'
    ],
    props: [],
    customization: `// Customize robot materials
const chromeWhiteMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xf0f0f0,
  metalness: 0.95,
  roughness: 0.15,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1
});

// Adjust animation timing
const wakeUpCycle = 15; // Total cycle in seconds

// Change colors
const accentColor = 0x00ffff; // Cyan glow`,
    version: '1.0.0',
    license: 'MIT'
  },

  'elite-card': {
    name: 'Elite Luxury Card',
    description: 'Premium card component with cursor glow effect, parallax background, and floating particles',
    category: 'UI Components',
    dependencies: ['react'],
    files: [
      {
        name: 'EliteCard.jsx',
        path: '/src/components/EliteCard.jsx',
        description: 'React component with interactive effects'
      },
      {
        name: 'EliteCard.css',
        path: '/src/components/EliteCard.css',
        description: 'Premium styling with animations and gradients'
      }
    ],
    installation: `npm install react`,
    usage: `import EliteCard from './components/EliteCard';

function App() {
  return (
    <EliteCard
      badge="EXCLUSIVE"
      title="Premium Product"
      subtitle="Limited Edition Collection"
      description="Experience unparalleled luxury with this exquisite piece."
      price="$12,999"
      image="https://example.com/image.jpg"
      features={[
        { icon: "✦", text: "Handcrafted Excellence" },
        { icon: "◆", text: "24K Gold Accents" },
        { icon: "✧", text: "Lifetime Warranty" }
      ]}
      ctaText="Acquire Now"
      ctaLink="/product"
    />
  );
}`,
    features: [
      'Mouse tracking cursor glow effect',
      'Parallax background shift on hover',
      '15 animated floating particles',
      'Pulsing badge with gradient',
      'Glassmorphic design',
      'Shimmer animation on CTA button',
      'Fully responsive layout',
      'Customizable colors and content'
    ],
    props: [
      { name: 'badge', type: 'string', required: false, description: 'Badge text (e.g., "NEW", "EXCLUSIVE")' },
      { name: 'title', type: 'string', required: true, description: 'Main card title' },
      { name: 'subtitle', type: 'string', required: false, description: 'Subtitle below title' },
      { name: 'description', type: 'string', required: true, description: 'Product/service description' },
      { name: 'price', type: 'string', required: false, description: 'Price display (e.g., "$999")' },
      { name: 'image', type: 'string', required: true, description: 'Image URL for card background' },
      { name: 'features', type: 'array', required: false, description: 'Array of {icon, text} feature objects' },
      { name: 'ctaText', type: 'string', required: false, default: 'Learn More', description: 'Call-to-action button text' },
      { name: 'ctaLink', type: 'string', required: false, default: '#', description: 'Link URL for CTA button' }
    ],
    customization: `// Change accent colors in EliteCard.css
--elite-accent: #ffd700; /* Gold */
--elite-glow: rgba(255, 215, 0, 0.6);

// Adjust particle count (in EliteCard.jsx)
const particleCount = 20; // Default is 15

// Modify animations
.elite-card:hover .elite-background {
  transform: scale(1.15); /* Increase parallax */
}`,
    version: '1.0.0',
    license: 'MIT'
  },

  'magic-card': {
    name: 'Magic Card',
    description: 'Interactive card with hover effects, shine animation, and gradient borders',
    category: 'UI Components',
    dependencies: ['react'],
    files: [
      {
        name: 'MagicCard.jsx',
        path: '/src/components/MagicCard.jsx',
        description: 'Card component with magic effects'
      }
    ],
    installation: `npm install react`,
    usage: `import MagicCard from './components/MagicCard';

function App() {
  return (
    <MagicCard>
      <h2>Your Content</h2>
      <p>Any JSX content goes here</p>
    </MagicCard>
  );
}`,
    features: [
      'Gradient border animation',
      'Hover shine effect',
      'Smooth transitions',
      'Glassmorphic backdrop',
      'Customizable through children'
    ],
    props: [
      { name: 'children', type: 'ReactNode', required: true, description: 'Card content' },
      { name: 'className', type: 'string', required: false, description: 'Additional CSS classes' }
    ],
    customization: `// Customize in your CSS
.magic-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-width: 3px; /* Adjust border thickness */
}`,
    version: '1.0.0',
    license: 'MIT'
  },

  'menu-conc': {
    name: 'Concentric Menu',
    description: 'Beautiful radial navigation menu with circular buttons arranged in concentric pattern',
    category: 'Navigation',
    dependencies: ['react', 'react-router-dom'],
    files: [
      {
        name: 'MenuConc.jsx',
        path: '/src/components/MenuConc/MenuConc.jsx',
        description: 'Menu component with radial layout'
      },
      {
        name: 'MenuConc.scss',
        path: '/src/components/MenuConc/MenuConc.scss',
        description: 'SCSS styling for circular menu'
      }
    ],
    installation: `npm install react react-router-dom sass`,
    usage: `import MenuConc from './components/MenuConc/MenuConc';

const menuItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' }
];

function App() {
  return (
    <div>
      <MenuConc items={menuItems} />
      {/* Your routes */}
    </div>
  );
}`,
    features: [
      'Radial circular button layout',
      'Smooth animations and transitions',
      'React Router integration',
      'Customizable positioning',
      'Hover effects on each button',
      'Responsive design'
    ],
    props: [
      { name: 'items', type: 'array', required: true, description: 'Array of {to, label} menu items' }
    ],
    customization: `// Adjust in MenuConc.scss
$size: 80px; // Button size
$radius: 250px; // Distance from center

// Change colors
.circular-disc {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

// Position
.menu-container {
  top: 30px;
  right: 30px;
}`,
    version: '1.0.0',
    license: 'MIT'
  },

  'contact-sipen': {
    name: 'Contact SIPEN Form',
    description: 'Modern contact form with glassmorphic design and smooth animations',
    category: 'Forms',
    dependencies: ['react'],
    files: [
      {
        name: 'contactSipen.js',
        path: '/src/contactSipen.js',
        description: 'Contact form component'
      }
    ],
    installation: `npm install react`,
    usage: `import ContactSipen from './contactSipen';

function App() {
  return (
    <div className="App">
      <ContactSipen />
    </div>
  );
}`,
    features: [
      'Glassmorphic design',
      'Form validation',
      'Smooth animations',
      'Responsive layout',
      'Modern UI/UX'
    ],
    props: [],
    customization: `// Customize styling
.contact-form {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
}`,
    version: '1.0.0',
    license: 'MIT'
  },

  'kori-pass-dash': {
    name: 'KoriPass Dashboard',
    description: 'Dashboard component with stats, charts, and data visualization',
    category: 'Dashboard',
    dependencies: ['react'],
    files: [
      {
        name: 'KoriPassDash.js',
        path: '/src/KoriPassDash.js',
        description: 'Dashboard component'
      },
      {
        name: 'KoriPassDashStyle.js',
        path: '/src/KoriPassDashStyle.js',
        description: 'Styled components and theme'
      }
    ],
    installation: `npm install react styled-components`,
    usage: `import KoriPassDash from './KoriPassDash';

function App() {
  return (
    <div className="App">
      <KoriPassDash />
    </div>
  );
}`,
    features: [
      'Data visualization',
      'Responsive grid layout',
      'Stats cards',
      'Modern design'
    ],
    props: [],
    customization: `// Update theme in KoriPassDashStyle.js
export const theme = {
  primary: '#667eea',
  secondary: '#764ba2',
  background: '#1a1a2e'
};`,
    version: '1.0.0',
    license: 'MIT'
  }
};

export default componentDocs;
