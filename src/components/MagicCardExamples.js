import React from 'react';
import { MagicCard } from './MagicCard';

const videoSrc = "/testDubai.mp4";

// Example themes
const oceanTheme = {
  primary: '#006994',
  secondary: '#0891b2',
  accent: '#0ea5e9',
  text: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.92)',
  background: 'linear-gradient(135deg, #006994, #0891b2)',
  modelBackground: 'linear-gradient(135deg, #1e40af, #3b82f6)',
  dunesBackground: 'linear-gradient(to top, #1e3a8a 0%, #3b82f6 55%, rgba(59, 130, 246, 0.85))',
};

const forestTheme = {
  primary: '#15803d',
  secondary: '#16a34a',
  accent: '#22c55e',
  text: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.92)',
  background: 'linear-gradient(135deg, #15803d, #16a34a)',
  modelBackground: 'linear-gradient(135deg, #166534, #15803d)',
  dunesBackground: 'linear-gradient(to top, #14532d 0%, #16a34a 55%, rgba(22, 163, 74, 0.85))',
};

const sunsetTheme = {
  primary: '#ea580c',
  secondary: '#f97316',
  accent: '#fb923c',
  text: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.92)',
  background: 'linear-gradient(135deg, #ea580c, #f97316)',
  modelBackground: 'linear-gradient(135deg, #dc2626, #ea580c)',
  dunesBackground: 'linear-gradient(to top, #991b1b 0%, #dc2626 55%, rgba(220, 38, 38, 0.85))',
};

// Custom artifacts examples
const techArtifacts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
        <line x1="8" y1="21" x2="16" y2="21"/>
        <line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    title: "AI Development",
    subtitle: "Machine Learning",
    description: "Advanced neural networks and deep learning solutions for complex problems.",
    stats: [
      { icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ), value: "99.5%" },
      { icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      ), value: "Fast" }
    ],
    cta: "Learn More"
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2"/>
      </svg>
    ),
    title: "Cloud Services",
    subtitle: "Infrastructure",
    description: "Scalable cloud solutions with 99.9% uptime guarantee.",
    stats: [
      { icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ), value: "$0.05/hr" },
      { icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      ), value: "24/7" }
    ],
    cta: "Deploy"
  }
];

const portfolioArtifacts = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14,2 14,8 20,8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10,9 9,9 8,9"/>
      </svg>
    ),
    title: "Portfolio",
    subtitle: "Creative Work",
    description: "A collection of my best projects and creative endeavors.",
    stats: [
      { icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 6L9 17l-5-5"/>
        </svg>
      ), value: "50+ Projects" }
    ],
    cta: "View Work"
  }
];

export const MagicCardExamples = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '40px', 
      padding: '40px',
      background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
      minHeight: '100vh'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px', color: '#1f2937' }}>
        MagicCard Component Examples
      </h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', 
        gap: '40px' 
      }}>
        
        {/* Default Desert Safari Card */}
        <div>
          <h2>Default Desert Safari</h2>
          <MagicCard />
        </div>

        {/* Video Background Example */}
        <div>
          <h2>Video Background</h2>
          <MagicCard
            backgroundVideo={videoSrc}
            backgroundVideoAutoPlay={true}
            backgroundVideoMuted={true}
            backgroundVideoLoop={true}
            backgroundVideoControls={false}
            backgroundVideoOpacity={0.8}
            title="Dubai Skyline"
            subtitle="Experience the stunning cityscape\nwith iconic architecture"
            titleColor="#ffffff"
            subtitleColor="#ffffff"
            weather="sunny"
            artifacts={[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                ),
                title: "Burj Khalifa",
                subtitle: "Observation Deck",
                description: "Experience breathtaking views from the world's tallest building.",
                stats: [
                  { icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                    </svg>
                  ), value: "148th Floor" },
                  { icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12,6 12,12 16,14"/>
                    </svg>
                  ), value: "Sunset Views" }
                ],
                cta: "Book Now"
              }
            ]}
          />
        </div>

        {/* Ocean Theme */}
        <div>
          <h2>Ocean Adventure</h2>
          <MagicCard
            theme={oceanTheme}
            title="Ocean Explorer"
            subtitle="Dive into the depths of marine adventure\nDiscover hidden treasures beneath"
            headerText="Maldives"
            location="Maldives"
            timezone={5}
            artifacts={[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"/>
                  </svg>
                ),
                title: "Coral Diving",
                subtitle: "Underwater Exploration",
                description: "Explore vibrant coral reefs and marine life in crystal clear waters.",
                stats: [
                  { icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                    </svg>
                  ), value: "4.8/5" }
                ],
                cta: "Book Dive"
              }
            ]}
          />
        </div>

        {/* Tech Theme with Custom Artifacts */}
        <div>
          <h2>Tech Solutions</h2>
          <MagicCard
            theme={forestTheme}
            title="AI Solutions"
            subtitle="Next-generation artificial intelligence\nBuilding the future today"
            headerText="Silicon Valley"
            location="California"
            timezone={-8}
            artifacts={techArtifacts}
            showDunes={false}
            showModel={false}
            showJewelry={false}
            background="linear-gradient(135deg, #0f172a, #1e293b)"
          />
        </div>

        {/* Minimalist Portfolio */}
        <div>
          <h2>Portfolio Card</h2>
          <MagicCard
            theme={sunsetTheme}
            title="John Doe"
            subtitle="Creative Designer & Developer\nCrafting digital experiences"
            headerText="Portfolio"
            location="New York"
            timezone={-5}
            artifacts={portfolioArtifacts}
            showWeather={false}
            showDunes={false}
            showParticles={false}
            titleFontSize="36px"
            headerFontSize="48px"
            width="350px"
            height="500px"
          />
        </div>

        {/* Custom Background Image */}
        <div>
          <h2>Mountain Adventure</h2>
          <MagicCard
            title="Alpine Trek"
            subtitle="Conquer majestic peaks\nExperience breathtaking views"
            headerText="Alps"
            location="Switzerland"
            timezone={1}
            showArtifacts={false}
            showModel={false}
            showDunes={false}
            background="rgba(0,0,0,0.3)"
            backgroundImage="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop"
            titleColor="#ffffff"
            headerColor="rgba(255,255,255,0.9)"
          />
        </div>

        {/* Compact Card */}
        <div>
          <h2>Compact Version</h2>
          <MagicCard
            title="Quick Card"
            subtitle="Compact design for smaller spaces"
            headerText="Mini"
            width="300px"
            height="400px"
            showArtifacts={false}
            showModel={false}
            showDunes={false}
            showParticles={false}
            titleFontSize="28px"
            headerFontSize="36px"
            background="linear-gradient(135deg, #7c3aed, #a855f7)"
          />
        </div>
      </div>

      {/* Event Handlers Example */}
      <div style={{ marginTop: '40px' }}>
        <h2>Interactive Example with Event Handlers</h2>
        <MagicCard
          title="Interactive Card"
          subtitle="Click me or hover on artifacts!"
          onCardClick={() => alert('Card clicked!')}
          onCtaClick={() => alert('CTA clicked!')}
          onArtifactClick={(artifact, index) => alert(`Artifact "${artifact.title}" clicked!`)}
          artifacts={[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4"/>
                  <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"/>
                </svg>
              ),
              title: "Clickable",
              subtitle: "Interactive Element",
              description: "This artifact responds to clicks with custom handlers.",
              cta: "Click Me"
            }
          ]}
        />
      </div>

      {/* No Gooey Waves Example */}
      <div style={{ marginTop: '40px' }}>
        <h2>No Gooey Waves</h2>
        <MagicCard
          title="Clean Design"
          subtitle="No distracting animations\nfor a cleaner look"
          headerText="Clean"
          showGooeyWaves={false}
          background="linear-gradient(135deg, #667eea, #764ba2)"
          artifacts={[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 12h8M12 8v8"/>
                </svg>
              ),
              title: "Minimal",
              subtitle: "Clean Interface",
              description: "A clean card without animated waves for professional use.",
              cta: "Details"
            }
          ]}
        />
      </div>
    </div>
  );
};

export default MagicCardExamples;
