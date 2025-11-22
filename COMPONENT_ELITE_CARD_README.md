# 💎 Elite Luxury Card Component

A premium card component with cursor glow effects, parallax background, floating particles, and glassmorphic design perfect for luxury products and high-end services.

## ✨ Features

- **Mouse Tracking Cursor Glow** - Dynamic light effect that follows mouse movement
- **Parallax Background** - Subtle image shift on hover for depth
- **15 Floating Particles** - Animated particles that drift across the card
- **Pulsing Badge** - Gradient badge with breathing animation
- **Glassmorphic Design** - Semi-transparent backdrop with blur
- **Shimmer CTA Button** - Animated shine effect on call-to-action
- **Responsive Layout** - Works beautifully on all screen sizes
- **Fully Customizable** - Easy to modify colors, content, and styling

## 📦 Installation

```bash
npm install react
```

## 🚀 Usage

### Basic Example

```jsx
import EliteCard from './components/EliteCard';
import './components/EliteCard.css';

function App() {
  return (
    <EliteCard
      badge="EXCLUSIVE"
      title="Premium Timepiece"
      subtitle="Limited Edition 2025"
      description="Handcrafted with precision, this masterpiece combines Swiss engineering with timeless elegance."
      price="$24,999"
      image="https://example.com/watch.jpg"
      features={[
        { icon: "✦", text: "Swiss Movement" },
        { icon: "◆", text: "18K Gold" },
        { icon: "✧", text: "Lifetime Warranty" }
      ]}
      ctaText="Reserve Now"
      ctaLink="/reserve"
    />
  );
}
```

### Multiple Cards Grid

```jsx
function ProductGrid() {
  const products = [
    {
      badge: "NEW ARRIVAL",
      title: "Diamond Collection",
      subtitle: "Spring 2025",
      description: "Exquisite craftsmanship meets modern design.",
      price: "$45,000",
      image: "/images/diamonds.jpg",
      features: [
        { icon: "💎", text: "Conflict-Free" },
        { icon: "✨", text: "Custom Cut" },
        { icon: "🎁", text: "Luxury Packaging" }
      ]
    },
    // More products...
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
      {products.map((product, idx) => (
        <EliteCard key={idx} {...product} />
      ))}
    </div>
  );
}
```

## ⚙️ Props API

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `badge` | string | No | - | Badge text displayed in top corner (e.g., "NEW", "EXCLUSIVE") |
| `title` | string | Yes | - | Main card title/product name |
| `subtitle` | string | No | - | Subtitle below the title |
| `description` | string | Yes | - | Product/service description |
| `price` | string | No | - | Price display (e.g., "$999" or "From $50/mo") |
| `image` | string | Yes | - | Image URL for card background |
| `features` | array | No | `[]` | Array of feature objects: `[{icon: "✦", text: "Feature"}]` |
| `ctaText` | string | No | "Learn More" | Call-to-action button text |
| `ctaLink` | string | No | "#" | Link URL for CTA button |

## 🎨 Customization

### Change Accent Colors

```css
/* In EliteCard.css, modify CSS variables */
:root {
  --elite-accent: #ffd700; /* Gold */
  --elite-glow: rgba(255, 215, 0, 0.6);
  --elite-gradient-start: rgba(255, 215, 0, 0.1);
  --elite-gradient-end: rgba(218, 165, 32, 0.1);
}
```

### Adjust Particle Count

```javascript
// In EliteCard.jsx, modify particle generation
const particleCount = 20; // Increase from 15

const particles = Array.from({ length: particleCount }, (_, i) => ({
  id: i,
  // ... particle properties
}));
```

### Modify Parallax Intensity

```css
/* In EliteCard.css */
.elite-card:hover .elite-background {
  transform: scale(1.2); /* Increase from 1.1 for stronger effect */
}
```

### Custom Animation Durations

```css
/* Change particle animation speed */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-30px); } /* Increase for more movement */
}

.elite-particle {
  animation: float 8s infinite; /* Slow down from 6s */
}
```

### Different Card Sizes

```css
/* Make cards larger */
.elite-card {
  min-height: 600px; /* Increase from 500px */
  max-width: 500px; /* Increase from 450px */
}
```

## 🎭 Styling Examples

### Dark Theme

```css
.elite-card {
  background: linear-gradient(135deg,
    rgba(10, 10, 20, 0.9),
    rgba(20, 15, 30, 0.85)
  );
  border-color: rgba(100, 80, 150, 0.3);
}
```

### Light Theme

```css
.elite-card {
  background: linear-gradient(135deg,
    rgba(255, 255, 255, 0.95),
    rgba(245, 245, 250, 0.9)
  );
  border-color: rgba(200, 200, 220, 0.4);
  color: #1a1a2e;
}
```

### Neon Cyberpunk

```css
:root {
  --elite-accent: #00ffff;
  --elite-glow: rgba(0, 255, 255, 0.8);
}

.elite-card {
  background: rgba(10, 0, 20, 0.9);
  border: 2px solid #00ffff;
  box-shadow: 0 0 30px rgba(0, 255, 255, 0.5);
}
```

## 🛠️ Technical Details

### Mouse Tracking

The component uses `onMouseMove` to track cursor position and creates a dynamic glow effect:

```javascript
const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  setMousePosition({
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  });
};
```

### Particle System

Particles are randomly positioned and animated with CSS keyframes:

```javascript
{
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 6}s`,
  animationDuration: `${6 + Math.random() * 4}s`
}
```

### Performance Optimization

- Uses CSS transforms for smooth animations (GPU accelerated)
- Particles use `will-change: transform` for optimization
- Backdrop filter limited to card boundary
- Event listeners cleaned up on unmount

## 💡 Use Cases

- **E-commerce**: Luxury product cards (watches, jewelry, fashion)
- **Real Estate**: Premium property listings
- **Services**: High-end consulting, legal, finance
- **Portfolios**: Designer/developer project showcases
- **SaaS**: Premium pricing plans and features
- **Travel**: Exclusive destinations and experiences
- **Automotive**: Luxury vehicle showcases

## 📋 Dependencies

```json
{
  "react": "^18.0.0"
}
```

## 🌐 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (backdrop-filter requires -webkit- prefix)
- Mobile: ✅ Responsive and touch-friendly

## 🎯 Accessibility

The component includes:
- Semantic HTML structure
- Alt text support for images
- Keyboard navigation for CTA button
- ARIA labels where appropriate
- Focus states for interactive elements

To enhance accessibility:

```jsx
<EliteCard
  image="product.jpg"
  imageAlt="Luxury gold watch with leather strap"
  title="Premium Timepiece"
  ariaLabel="View details for Premium Timepiece"
/>
```

## 📸 Best Practices

1. **Image Quality**: Use high-resolution images (min 800x600px)
2. **Contrast**: Ensure text is readable on background images
3. **Loading**: Add skeleton loaders for image loading states
4. **Alt Text**: Always provide descriptive alt text
5. **Performance**: Lazy load cards below the fold

## 🐛 Troubleshooting

**Cursor glow doesn't work:**
- Ensure JavaScript is enabled
- Check that mouse events aren't blocked by parent elements

**Particles don't animate:**
- Verify CSS keyframes are loaded
- Check for CSS conflicts with animation property

**Blurry backdrop:**
- backdrop-filter requires HTTPS in production
- Some browsers need `-webkit-backdrop-filter` prefix

**Image doesn't show:**
```jsx
// Add error handling
<EliteCard
  image="path/to/image.jpg"
  fallbackImage="/placeholder.jpg"
/>
```

## 📄 License

MIT License - Free to use in commercial and personal projects

## 🔖 Version

1.0.0

---

Made with ❤️ by Component Showcase
