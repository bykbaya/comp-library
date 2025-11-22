import EliteCard from './EliteCard';

import React from 'react';
import { MagicCard } from './MagicCard';

const videoSrc = "/testDubai.mp4";
const videoSrcAlt = "/testDubai.mp4";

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

        {/* Cosmic Robot Card */}
        <div>
          <h2>Cosmic Intelligence</h2>
          <MagicCard
            style={{ cursor: 'pointer' }}
            title="Cosmic Robot"
            subtitle="Exploring the digital universe\nwith advanced AI technology"
            titleColor="#ffffff"
            subtitleColor="#ffffff"
            weather="raining"
            backgroundVideo={videoSrcAlt}
            backgroundVideoAutoPlay={true}
            backgroundVideoMuted={true}
            backgroundVideoLoop={true}
            backgroundVideoControls={false}
            location="Digital Space"
            artifacts={[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                ),
                title: "Neural Core",
                subtitle: "Quantum Processing",
                description: "Advanced AI architecture with infinite processing capabilities.",
                stats: [
                  { icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                    </svg>
                  ), value: "∞" },
                  { icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
                    </svg>
                  ), value: "Elite" }
                ],
                cta: "Explore"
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

      {/* Elite Card Examples */}
      <div style={{ marginTop: '80px', borderTop: '2px solid #d4af37', paddingTop: '40px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '20px', color: '#1f2937', fontFamily: 'Playfair Display, serif' }}>
          ✨ Elite Premium Card Collection
        </h1>
        <p style={{ textAlign: 'center', marginBottom: '60px', color: '#6b7280', maxWidth: '600px', margin: '0 auto 60px' }}>
          Ultra-premium card designs with sophisticated animations, parallax effects, and luxury aesthetics perfect for high-end product showcases and exclusive offerings.
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', 
          gap: '60px',
          justifyItems: 'center'
        }}>
          
          {/* Default Elite Card - Luxury Watch */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Luxury Timepiece</h2>
            <EliteCard
              title="Royal Collection"
              subtitle="Swiss Craftsmanship"
              price="$12,500"
              description="Hand-assembled mechanical masterpiece featuring 18k gold, sapphire crystal, and perpetual calendar complications."
              features={[
                "Swiss Movement",
                "18k Gold Case",
                "Sapphire Crystal",
                "50m Water Resistant"
              ]}
              badge="Limited"
              imageUrl="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=1200&fit=crop"
              ctaText="Reserve Now"
              accentColor="#d4af37"
            />
          </div>

          {/* Premium Automotive */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Automotive Excellence</h2>
            <EliteCard
              title="Continental GT"
              subtitle="Bentley Motors"
              price="$225,000"
              description="The pinnacle of British luxury and performance. Hand-crafted interiors meet cutting-edge engineering."
              features={[
                "626 HP W12 Engine",
                "0-60 in 3.6s",
                "Mulliner Interior",
                "Touring Specification"
              ]}
              badge="2024"
              imageUrl="https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=1200&fit=crop"
              ctaText="Schedule Test Drive"
              accentColor="#c9a961"
            />
          </div>

          {/* Real Estate Luxury */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Penthouse Collection</h2>
            <EliteCard
              title="Sky Residence"
              subtitle="Manhattan Views"
              price="$18.5M"
              description="Crown jewel of architectural excellence. Panoramic city views from your private 5,000 sq ft sanctuary in the clouds."
              features={[
                "5,000 Sq Ft",
                "360° Views",
                "Private Terrace",
                "Smart Home"
              ]}
              badge="Exclusive"
              imageUrl="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1200&fit=crop"
              ctaText="Private Showing"
              accentColor="#b8965f"
            />
          </div>

          {/* Fashion & Jewelry */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Haute Couture</h2>
            <EliteCard
              title="Diamond Collection"
              subtitle="Tiffany & Co."
              price="$45,000"
              description="Exquisite craftsmanship meets timeless elegance. Each piece tells a story of unparalleled beauty and sophistication."
              features={[
                "Conflict-Free",
                "Certified Diamonds",
                "Platinum Setting",
                "Lifetime Warranty"
              ]}
              badge="Heritage"
              imageUrl="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1200&fit=crop"
              ctaText="Book Appointment"
              accentColor="#daa520"
            />
          </div>

          {/* Travel & Experiences */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Exclusive Getaway</h2>
            <EliteCard
              title="Maldives Sanctuary"
              subtitle="Private Island"
              price="$25,000/night"
              description="Your own island paradise. Overwater villa with personal chef, yacht, and spa services in the world's most beautiful waters."
              features={[
                "Private Butler",
                "Chef's Table",
                "Yacht Access",
                "Spa & Wellness"
              ]}
              badge="Ultra Luxury"
              imageUrl="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&h=1200&fit=crop"
              ctaText="Inquire Now"
              accentColor="#c5a572"
            />
          </div>

          {/* Art & Collectibles */}
          <div>
            <h2 style={{ marginBottom: '20px' }}>Fine Art Acquisition</h2>
            <EliteCard
              title="Contemporary Masters"
              subtitle="Gallery Collection"
              price="$2.8M"
              description="Investment-grade contemporary artwork by internationally acclaimed artists. Certified provenance and museum-quality pieces."
              features={[
                "Authenticated",
                "Museum Quality",
                "Insured Shipping",
                "Investment Grade"
              ]}
              badge="Collector"
              imageUrl="https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&h=1200&fit=crop"
              ctaText="View Collection"
              accentColor="#cfb87c"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default MagicCardExamples;
