import React, { useMemo, useCallback } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import CosmicRobotHeroSection from './Arobot';
import ExamplesPage from './ExamplesPage';
import Coin from './Coin';
import EducationalGame from './components/EducationalGame';
import GameScene from './components/GameScene';
import GameUI from './components/GameUI';
import HandTracker from './components/HandTracker';
import MouseHandTracker from './components/MouseHandTracker';
import SpaceControlPanel from './components/SpaceControlPanel';
import WalletCard from './components/WalletCard';
import MotorhomeCardDemo from './components/MotorhomeCardDemo';
import MenuConc from './components/MenuConc/MenuConc';
import BookEcom from './inspi/bookEcom/BookEcom';
import BookSlider from './inspi/bookSlider/BookSlider';
import ShoeCom from './inspi/shoeCom/ShoeCom';
import CardTransitionDemo from './inspi/cardTransition/CardTransitionDemo';
import PCardExactDemo from './components/PCardExact/PCardExactDemo';
import ComponentShowcase from './components/ComponentShowcase';
import GitFlowGuide from './components/GitFlowGuide';
import DockerFlowGuide from './components/DockerFlowGuide';
import NpmFlowGuide from './components/NpmFlowGuide';
import MavenFlowGuide from './components/MavenFlowGuide';
import SubscriptionPlans from './components/SubscriptionPlans';
import { SubscriptionProvider } from './contexts/SubscriptionContext';

const HomeShowcase = ({ sections, onNavigate }) => {
  const valueProps = useMemo(
    () => [
      {
        title: 'Design with Confidence',
        copy: 'Pixel-perfect layouts, polished transitions, and responsive breakpoints engineered for premium storefronts and product demos.',
      },
      {
        title: 'Launch-Ready Motion',
        copy: 'Three.js experiences, interactive canvases, and cinematic hero sections that are ready to drop into your next flagship release.',
      },
      {
        title: 'Developer Friendly',
        copy: 'Type-safe props, modular architecture, and extensive theming tokens that help teams move from prototype to production in days, not weeks.',
      },
    ],
    []
  );

  const handleScrollToShowcase = useCallback(() => {
    const section = document.getElementById('showcase-collection');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <main className="home-showcase bg-[#0f172a]">
      <section className="hero">
        <span className="hero-eyebrow">Boutique Component Gallery</span>
        <h1 className="hero-title">
          Elevate your product launches with <span className="hero-highlight">ready-to-sell UI experiences</span> crafted for discerning brands.
        </h1>
        <p className="hero-subtitle">
          A curated library of interactive modules, immersive 3D scenes, and premium marketing layouts. Ship faster, differentiate harder, and keep your visuals on-brand from the very first impression.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('/coin')}>
            Launch a live demo
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => onNavigate('/pricing')}>
            View Pricing Plans
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleScrollToShowcase}>
            Browse Components
          </button>
        </div>
        <div className="hero-metrics" role="list">
          <div className="metric" role="listitem">
            <strong>25+</strong>
            <span>Premium component experiences</span>
          </div>
          <div className="metric" role="listitem">
            <strong>3D • Motion • UI</strong>
            <span>Built on React, Three.js, and GSAP</span>
          </div>
          <div className="metric" role="listitem">
            <strong>Client-ready</strong>
            <span>Polished, annotated, and production tested</span>
          </div>
        </div>
      </section>

      <section id="showcase-collection" className="showcase-section">
        <header className="section-header">
          <h2>Featured launch-ready components</h2>
          <p>Hand-picked experiences that demonstrate depth, craft, and the versatility of this collection.</p>
        </header>
        <div className="showcase-grid">
          {sections.map((item) => (
            <article key={item.id} className="showcase-card" style={{ '--card-accent': item.accent }}>
              <span className="card-tag">{item.tagline}</span>
              <h3>{item.title}</h3>
              <p className="card-description">{item.description}</p>
              <dl className="card-meta">
                <div>
                  <dt>Best suited for</dt>
                  <dd>{item.useCase}</dd>
                </div>
                <div>
                  <dt>Core stack</dt>
                  <dd>{item.techStack}</dd>
                </div>
              </dl>
              <div className="card-actions">
                <button type="button" className="btn btn-ghost" onClick={() => onNavigate(item.path)}>
                  View live demo
                </button>
                <button
                  type="button"
                  className="btn btn-docs"
                  onClick={() => onNavigate(item.docsPath)}
                  title="View documentation and download component"
                >
                  📥 Docs & Download
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="value-section" aria-labelledby="value-proposition-heading">
        <header className="section-header">
          <h2 id="value-proposition-heading">Why teams choose this collection</h2>
          <p>Every module blends high-end aesthetics with dependable engineering, making it ideal for pitches, product launches, and marketplace sales.</p>
        </header>
        <div className="value-grid">
          {valueProps.map((item) => (
            <article key={item.title} className="value-card">
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="app-footer">
        <div>
          <h2>Ready to showcase these experiences?</h2>
          <p>Bundle them into your next RFP, marketplace listing, or client presentation. Need a bespoke variation? Let's collaborate.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('/examples')}>
          Explore the full library
        </button>
      </footer>
    </main>
  );
};

function App() {
  const navigate = useNavigate();

  const componentShowcase = useMemo(
    () => [
      {
        id: 'cosmic-robot',
        title: 'Cosmic Robot Hero',
        description: 'An animated 3D robot hero section with floating elements, dynamic lighting, and immersive space atmosphere.',
        path: '/cosmic-robot',
        docsPath: '/docs/cosmic-robot',
        tagline: 'Animated hero section',
        useCase: 'Tech startups, SaaS platforms, AI product launches',
        techStack: 'React • CSS animations • custom illustrations',
        accent: 'var(--accent-neon)',
      },
      {
        id: 'coin',
        title: 'Minted Motion',
        description: 'A cinematic 3D coin experience with dynamic lighting, depth-of-field, and scroll-triggered choreography.',
        path: '/coin',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Three.js feature piece',
        useCase: 'Fintech hero sections, NFT drops, premium product launches',
        techStack: 'React • Three.js • custom shaders',
        accent: 'var(--accent-frost)',
      },
      {
        id: 'git-flow',
        title: 'Git Flow Visual Guide',
        description: 'A dashboard-style Three.js map that animates Git commands with audio cues and contextual tooltips.',
        path: '/git-guide',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Interactive systems map',
        useCase: 'Engineering onboarding, internal documentation hubs, workshops',
        techStack: 'React • Three.js • Web Audio API',
        accent: 'var(--accent-lagoon)',
      },
      {
        id: 'docker-flow',
        title: 'Docker Flow Guide',
        description: 'An interactive SVG visualization of Docker workflows, from building images to deploying containers.',
        path: '/docker-guide',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Containerization tutorial',
        useCase: 'DevOps training, deployment guides, CI/CD education',
        techStack: 'React • SVG • Web Audio API',
        accent: 'var(--accent-blue)',
      },
      {
        id: 'npm-flow',
        title: 'npm Flow Guide',
        description: 'Step-by-step interactive guide to npm package management, from initialization to publishing.',
        path: '/npm-guide',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Package management tutorial',
        useCase: 'JavaScript development, project setup, dependency management',
        techStack: 'React • SVG • Web Audio API',
        accent: 'var(--accent-red)',
      },
      {
        id: 'maven-flow',
        title: 'Maven Flow Guide',
        description: 'Comprehensive Maven workflow visualization for Java projects, covering build lifecycle and deployment.',
        path: '/maven-guide',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Build automation tutorial',
        useCase: 'Java development, enterprise projects, build pipelines',
        techStack: 'React • SVG • Web Audio API',
        accent: 'var(--accent-orange)',
      },
      {
        id: 'book-ecom',
        title: 'Boutique Book E‑commerce',
        description: 'Modular product storytelling with layered typography, on-scroll reveals, and conversion-optimized CTAs.',
        path: '/book-ecom',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Conversion-first storytelling',
        useCase: 'Publishing storefronts, editorial landing pages, curated catalogs',
        techStack: 'React • Framer Motion • Tailwind',
        accent: 'var(--accent-sunset)',
      },
      {
        id: 'card-transition',
        title: 'Card Transition Studio',
        description: 'High-end card layouts with parallax motion, layered hover states, and seamless detail transitions.',
        path: '/card-transition',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Luxury UI system',
        useCase: 'SaaS dashboards, creative portfolios, design system showcases',
        techStack: 'React • GSAP • CSS custom properties',
        accent: 'var(--accent-neon)',
      },
      {
        id: 'educational-game',
        title: 'Educational Game Suite',
        description: 'Gesture-enabled gameplay, adaptive scoring, and classroom-friendly UX wrapped in a cinematic Three.js cockpit.',
        path: '/educational-game',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Immersive learning module',
        useCase: 'STEM workshops, edtech launches, interactive exhibits',
        techStack: 'React • Three.js • custom audio hooks',
        accent: 'var(--accent-lagoon)',
      },
      {
        id: 'motorhome-card',
        title: 'Motorhome Experience Deck',
        description: 'An immersive catalogue with pricing states, comparison views, and dealer-ready presentation flows.',
        path: '/motorhome-card',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Sales enablement kit',
        useCase: 'Automotive retail, travel experiences, premium subscriptions',
        techStack: 'React • Styled Components • motion presets',
        accent: 'var(--accent-lagoon)',
      },
      {
        id: 'shoe-com',
        title: 'Shoe Commerce Showcase',
        description: 'Product carousels, hero swatches, and editorial storytelling tailored for fashion-forward brands.',
        path: '/shoe-com',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Commerce accelerator',
        useCase: 'Footwear DTC, apparel marketplaces, seasonal drops',
        techStack: 'React • Intersection Observers • Tailwind',
        accent: 'var(--accent-violet)',
      },
      {
        id: 'pcard-exact',
        title: 'Precision Card Suite',
        description: 'A family of premium payment cards with layered motion, glassmorphism, and configurable variants.',
        path: '/pcard-exact',
        docsPath: '/examples', // No specific docs page yet
        tagline: 'Financial UI bundle',
        useCase: 'Digital banking, loyalty programs, fintech dashboards',
        techStack: 'React • CSS Grid • tokenized themes',
        accent: 'var(--accent-amber)',
      },
    ],
    []
  );

  const menuItems = useMemo(
    () => [
      {
        id: 'home',
        label: 'Home',
        onClick: () => navigate('/'),
      },
      {
        id: 'cosmic-robot',
        label: 'Cosmic Robot',
        onClick: () => navigate('/cosmic-robot'),
      },
      {
        id: 'git-flow',
        label: 'Git Navigator',
        onClick: () => navigate('/git-guide'),
      },
      {
        id: 'docker-flow',
        label: 'Docker Guide',
        onClick: () => navigate('/docker-guide'),
      },
      {
        id: 'npm-flow',
        label: 'npm Guide',
        onClick: () => navigate('/npm-guide'),
      },
      {
        id: 'maven-flow',
        label: 'Maven Guide',
        onClick: () => navigate('/maven-guide'),
      },
      ...componentShowcase.filter(item => item.id !== 'cosmic-robot' && item.id !== 'git-flow').map((item) => ({
        id: item.id,
        label: item.title,
        onClick: () => navigate(item.path),
      })),
      {
        id: 'examples',
        label: 'Examples',
        onClick: () => navigate('/examples'),
      },
      {
        id: 'educational-game',
        label: 'Education',
        onClick: () => navigate('/educational-game'),
      },
      {
        id: 'hand-tracker',
        label: 'Hand Track',
        onClick: () => navigate('/hand-tracker'),
      },
      {
        id: 'wallet-card',
        label: 'Wallet',
        onClick: () => navigate('/wallet-card'),
      },
    ],
    [componentShowcase, navigate]
  );

  const headerLinks = useMemo(
    () => [
      {
        id: 'showcase',
        label: 'Showcase',
        action: () => navigate('/'),
      },
      {
        id: 'pricing',
        label: 'Pricing',
        action: () => navigate('/pricing'),
      },
      {
        id: 'examples',
        label: 'Examples',
        action: () => navigate('/examples'),
      },
      {
        id: 'contact',
        label: 'Book a Call',
        action: () => {
          const section = document.getElementById('contact');
          if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            navigate('/');
            setTimeout(() => {
              const fallback = document.getElementById('contact');
              fallback?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
          }
        },
      },
    ],
    [navigate]
  );

  return (
    <>
      <header className="app-header">
        <nav className="app-nav" aria-label="Primary">
          <Link to="/" className="nav-brand" aria-label="Component gallery home">
            <span className="brand-mark" aria-hidden="true">FC</span>
            <span className="brand-name">Farm Connect Studio</span>
          </Link>
          <div className="nav-links">
            {headerLinks.map((link) => (
              <button key={link.id} type="button" className="nav-link" onClick={link.action}>
                {link.label}
              </button>
            ))}
          </div>
          <button type="button" className="nav-cta" onClick={() => navigate('/coin')}>
            Preview live
          </button>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomeShowcase sections={componentShowcase} onNavigate={navigate} />} />
        <Route path="/pricing" element={<SubscriptionPlans />} />
        <Route path="/cosmic-robot" element={<CosmicRobotHeroSection />} />
        <Route path="/examples" element={<ExamplesPage />} />
        <Route path="/coin" element={<Coin />} />
        <Route path="/book-ecom" element={<BookEcom />} />
        <Route path="/book-slider" element={<BookSlider />} />
        <Route path="/git-guide" element={<GitFlowGuide />} />
        <Route path="/docker-guide" element={<DockerFlowGuide />} />
        <Route path="/npm-guide" element={<NpmFlowGuide />} />
        <Route path="/maven-guide" element={<MavenFlowGuide />} />
        <Route path="/motorhome-card" element={<MotorhomeCardDemo />} />
        <Route path="/shoe-com" element={<ShoeCom />} />
        <Route path="/card-transition" element={<CardTransitionDemo />} />
        <Route path="/pcard-exact" element={<PCardExactDemo />} />
        <Route path="/educational-game" element={<EducationalGame />} />
        <Route path="/game-scene" element={<GameScene />} />
        <Route path="/game-ui" element={<GameUI />} />
        <Route path="/hand-tracker" element={<HandTracker />} />
        <Route path="/mouse-hand-tracker" element={<MouseHandTracker />} />
        <Route path="/space-control-panel" element={<SpaceControlPanel />} />
        <Route path="/wallet-card" element={<WalletCard />} />

        {/* Component Documentation Pages with Download */}
        <Route path="/docs/cosmic-robot" element={<ComponentShowcase componentId="cosmic-robot" />} />
        <Route path="/docs/coin" element={<ComponentShowcase componentId="coin" />} />
        <Route path="/docs/git-flow" element={<ComponentShowcase componentId="git-flow" />} />
        <Route path="/docs/docker-flow" element={<ComponentShowcase componentId="docker-flow" />} />
        <Route path="/docs/npm-flow" element={<ComponentShowcase componentId="npm-flow" />} />
        <Route path="/docs/maven-flow" element={<ComponentShowcase componentId="maven-flow" />} />
        <Route path="/docs/book-ecom" element={<ComponentShowcase componentId="book-ecom" />} />
        <Route path="/docs/card-transition" element={<ComponentShowcase componentId="card-transition" />} />
        <Route path="/docs/educational-game" element={<ComponentShowcase componentId="educational-game" />} />
        <Route path="/docs/motorhome-card" element={<ComponentShowcase componentId="motorhome-card" />} />
        <Route path="/docs/shoe-com" element={<ComponentShowcase componentId="shoe-com" />} />
        <Route path="/docs/pcard-exact" element={<ComponentShowcase componentId="pcard-exact" />} />
        <Route path="/docs/elite-card" element={<ComponentShowcase componentId="elite-card" />} />
        <Route path="/docs/magic-card" element={<ComponentShowcase componentId="magic-card" />} />
        <Route path="/docs/menu-conc" element={<ComponentShowcase componentId="menu-conc" />} />
        <Route path="/docs/contact-sipen" element={<ComponentShowcase componentId="contact-sipen" />} />
        <Route path="/docs/kori-pass-dash" element={<ComponentShowcase componentId="kori-pass-dash" />} />
      </Routes>

      <MenuConc
        items={menuItems}
        toggleOpenText="☰"
        toggleCloseText="✕"
        defaultOpenDelayMs={1200}
        className="app-menu-conc"
        position="bottom-right"
      />
    </>
  );
}

// Wrap the App with SubscriptionProvider
const AppWithSubscription = () => (
  <SubscriptionProvider>
    <App />
  </SubscriptionProvider>
);

export default AppWithSubscription;
