import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import styled, { keyframes, css } from 'styled-components';

// Default theme
const defaultTheme = {
  primary: '#a8d5e2',
  secondary: '#7fb3d3',
  accent: '#4da6dd',
  text: '#ffffff',
  textSecondary: 'rgba(255, 255, 255, 0.92)',
  background: 'linear-gradient(135deg, #a8d5e2, #7fb3d3)',
  modelBackground: 'linear-gradient(135deg, #deb4a7, #c19782)',
  dunesBackground: 'linear-gradient(to top, #d4a574 0%, #e8c5a0 55%, rgba(232, 197, 160, 0.85))',
};

// Keyframe animations
const shimmer = keyframes`
  to {
    transform: translateX(100%);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.55;
  }
  50% {
    transform: translateY(-18px) scale(1.15);
    opacity: 1;
  }
`;

const blob = keyframes`
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-22px) scale(1.15);
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 2;
  transform-style: preserve-3d;
`;

// Styled components
const CardContainer = styled.div`
  width: ${props => props.$width || '400px'};
  height: ${props => props.$height || '600px'};
  border-radius: ${props => props.$borderRadius || '32px'};
  position: relative;
  overflow: ${props => (props.$hasVideoBackground || props.$hasArtifacts) ? 'visible' : 'hidden'};
  cursor: pointer;
  background: ${props => 
    props.$hasVideoBackground 
      ? 'rgba(0, 0, 0, 0.2)' 
      : props.$background || props.theme?.background || defaultTheme.background
  };
  ${props => props.$backgroundImage && !props.$hasVideoBackground && css`
    background-image: url(${props.$backgroundImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  `}
  box-shadow: ${props => 
    props.$hasVideoBackground 
      ? '0 25px 50px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)' 
      : '0 20px 40px rgba(0, 0, 0, 0.15)'
  };
  border: ${props => props.$hasVideoBackground ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'};
  backdrop-filter: ${props => props.$hasVideoBackground ? 'blur(10px)' : 'none'};
  transform-style: preserve-3d;
  transition: box-shadow 0.5s, transform 0.3s ease;
  font-family: ${props => props.$fontFamily || "'Inter', system-ui, sans-serif"};
  display: ${props => props.$hidden ? 'none' : 'block'};

  &:hover {
    box-shadow: ${props => 
      props.$hasVideoBackground 
        ? '0 35px 70px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)' 
        : '0 32px 72px -12px rgba(0, 0, 0, 0.35)'
    };
    transform: translateY(-5px);
  }

  @media (max-width: 520px) {
    width: ${props => props.$mobileWidth || '340px'};
    height: ${props => props.$mobileHeight || '560px'};
  }
`;

const VideoBackground = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: ${props => props.$objectFit || 'cover'};
  z-index: 1;
  opacity: ${props => props.$opacity || 0.85};
  filter: ${props => props.$filter || 'none'};
  transform: ${props => props.$transform || 'none'};
  border-radius: ${props => props.$borderRadius || '32px'};
  overflow: hidden;
`;

const CursorLight = styled.div`
  position: absolute;
  width: 220px;
  height: 220px;
  pointer-events: none;
  opacity: 0;
  border-radius: 50%;
  background: radial-gradient(
    circle at 35% 35%,
    rgba(255, 255, 255, 0.6),
    rgba(255, 255, 255, 0.15) 45%,
    rgba(255, 255, 255, 0) 70%
  );
  mix-blend-mode: screen;
  filter: blur(4px);
  transition: opacity 0.25s;
  z-index: 20;
  will-change: transform;
`;

const Shimmer = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
  z-index: 10;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      120deg,
      transparent,
      rgba(255, 255, 255, 0.15) 45%,
      transparent 70%
    );
    animation: ${shimmer} 6s linear infinite;
  }
`;

const Weather = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: ${props => props.$show ? 'flex' : 'none'};
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  padding: 10px 14px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 4px 16px -4px rgba(0, 0, 0, 0.25);
  font-size: 12px;
  font-weight: 500;
  z-index: 18;
  color: ${props => props.$textColor || '#000'};
`;

const WeatherIcon = styled.div`
  width: 54px;
  height: 54px;
  position: relative;
`;

const Sun = styled.div`
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  left: 4px;
  top: 6px;
  background: radial-gradient(
    circle at 30% 30%,
    #fff7c2,
    #ffd347 55%,
    #ffb347
  );
  box-shadow: 0 0 12px 4px rgba(255, 210, 80, 0.55),
    0 0 30px -4px rgba(255, 160, 0, 0.8);
`;

const Cloud = styled.div`
  position: absolute;
  bottom: 4px;
  left: 18px;
  width: 38px;
  height: 20px;
  background: linear-gradient(135deg, #fff, #edf2f4);
  border-radius: 20px;
  box-shadow: 0 4px 10px -2px rgba(0, 0, 0, 0.15);

  &:before,
  &:after {
    content: '';
    position: absolute;
    background: inherit;
    border-radius: inherit;
  }

  &:before {
    width: 24px;
    height: 24px;
    left: -12px;
    top: -6px;
  }

  &:after {
    width: 18px;
    height: 18px;
    right: -6px;
    top: -4px;
  }
`;

const Time = styled.div`
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.5px;
`;

const Location = styled.div`
  font-size: 10px;
  text-transform: uppercase;
  opacity: 0.7;
  margin-top: 2px;
  letter-spacing: 1px;
`;

const Dubai = styled.div`
  position: absolute;
  top: ${props => props.$top || '40px'};
  left: ${props => props.$left || '40px'};
  font-size: ${props => props.$fontSize || '72px'};
  font-weight: ${props => props.$fontWeight || '300'};
  color: ${props => props.$color || props.theme?.text || defaultTheme.text};
  letter-spacing: ${props => props.$letterSpacing || '-2px'};
  z-index: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
  transition: transform 0.18s, opacity 0.4s;
  display: ${props => props.$show ? 'block' : 'none'};

  @media (max-width: 520px) {
    font-size: ${props => props.$mobileFontSize || '56px'};
    top: ${props => props.$mobileTop || '34px'};
    left: ${props => props.$mobileLeft || '30px'};
  }
`;

const ModelWrap = styled.div`
  position: absolute;
  top: ${props => props.$top || '160px'};
  left: 50%;
  width: ${props => props.$width || '300px'};
  height: ${props => props.$height || '280px'};
  transform: translateX(-50%);
  z-index: 2;
  transition: transform 0.18s;
  display: ${props => props.$show ? 'block' : 'none'};
`;

const Model = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: 26px;
  background: ${props => props.$background || props.theme?.modelBackground || defaultTheme.modelBackground};
  ${props => props.$backgroundImage && css`
    background-image: url(${props.$backgroundImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  `}
  box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.45) inset,
    0 8px 20px -6px rgba(0, 0, 0, 0.35);
  overflow: hidden;
`;

const Jewelry = styled.div`
  position: absolute;
  top: 14px;
  right: 20px;
  width: 42px;
  height: 22px;
  border-radius: 50%;
  background: ${props => props.$background || `linear-gradient(45deg, ${props.theme?.accent || defaultTheme.accent}, ${props.theme?.secondary || defaultTheme.secondary})`};
  border: 2px solid rgba(255, 255, 255, 0.45);
  box-shadow: 0 0 10px rgba(77, 166, 221, 0.55),
    0 0 25px -6px rgba(77, 166, 221, 0.9);
  transition: transform 0.25s, box-shadow 0.25s;
  display: ${props => props.$show ? 'block' : 'none'};
`;

const Dunes = styled.div`
  position: absolute;
  inset: auto 0 0 0;
  height: ${props => props.$height || '200px'};
  background: ${props => props.$background || props.theme?.dunesBackground || defaultTheme.dunesBackground};
  ${props => props.$backgroundImage && css`
    background-image: url(${props.$backgroundImage});
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  `}
  border-radius: 0 0 32px 32px;
  z-index: 1;
  transition: transform 0.25s;
  overflow: hidden;
  display: ${props => props.$show ? 'block' : 'none'};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
        ellipse 200px 60px at 50% 100%,
        #c49660 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse 150px 40px at 20% 80%,
        #b8845a 0%,
        transparent 55%
      ),
      radial-gradient(
        ellipse 180px 50px at 80% 90%,
        #d4a574 0%,
        transparent 55%
      );
    opacity: ${props => props.$overlayOpacity || '0.7'};
  }
`;

const Ripples = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 100px;
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 8px,
    rgba(255, 255, 255, 0.15) 8px,
    rgba(255, 255, 255, 0.15) 12px
  );
  border-radius: 50%;
  opacity: 0.55;
`;

const Content = styled.div`
  position: absolute;
  left: 40px;
  right: 40px;
  bottom: 48px;
  z-index: 3;
  transition: transform 0.18s;

  @media (max-width: 520px) {
    left: 32px;
    right: 32px;
    bottom: 44px;
  }
`;

const Title = styled.h1`
  font-size: ${props => props.$fontSize || '48px'};
  font-weight: ${props => props.$fontWeight || '600'};
  color: ${props => props.$color || props.theme?.text || defaultTheme.text};
  margin: 0 0 12px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  letter-spacing: ${props => props.$letterSpacing || '-1px'};

  @media (max-width: 520px) {
    font-size: ${props => props.$mobileFontSize || '42px'};
  }
`;

const Subtitle = styled.p`
  font-size: ${props => props.$fontSize || '18px'};
  color: ${props => props.$color || props.theme?.textSecondary || defaultTheme.textSecondary};
  line-height: ${props => props.$lineHeight || '1.4'};
  margin: 0;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
`;

const CTA = styled.button`
  position: absolute;
  bottom: 40px;
  right: 40px;
  width: 56px;
  height: 56px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 6px 18px -4px rgba(0, 0, 0, 0.25);
  transition: all 0.28s;
  z-index: 4;

  svg {
    width: 24px;
    height: 24px;
    stroke: #2e3436;
    transition: transform 0.45s;
  }

  ${CardContainer}:hover & {
    transform: translateZ(40px) scale(1.08);
    background: #fff;

    svg {
      transform: translateX(4px);
    }
  }

  @media (max-width: 520px) {
    bottom: 34px;
    right: 34px;
  }
`;

const Floating = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  display: ${props => props.$show ? 'block' : 'none'};
`;

const Particle = styled.div`
  position: absolute;
  width: ${props => props.$size || '4px'};
  height: ${props => props.$size || '4px'};
  background: ${props => props.$color || 'rgba(255, 255, 255, 0.65)'};
  border-radius: 50%;
  animation: ${float} ${props => props.$duration || '6s'} ease-in-out infinite;

  &:nth-child(1) {
    top: 20%;
    left: 12%;
  }

  &:nth-child(2) {
    top: 42%;
    right: 15%;
    animation-delay: 1.8s;
  }

  &:nth-child(3) {
    top: 63%;
    left: 22%;
    animation-delay: 3.2s;
  }
`;

const Artifacts = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -30px);
  width: ${props => {
    const count = Math.min(props.$artifactCount || 5, 5);
    if (count === 1) return '48px';
    // Calculate total width needed: (count - 1) * spacing + artifact_width
    const spacing = window.innerWidth <= 520 ? 62 : 70;
    return `${(count - 1) * spacing + 48}px`;
  }};
  height: calc(48px + 16px);
  z-index: 30;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  will-change: transform;
  display: ${props => props.$show ? 'block' : 'none'};

  ${CardContainer}:hover & {
    opacity: 1;
    transform: translate(-50%, 0);
    pointer-events: auto;
  }

  @media (max-width: 520px) {
    width: ${props => {
      const count = Math.min(props.$artifactCount || 5, 5);
      if (count === 1) return '48px';
      // Calculate total width needed: (count - 1) * spacing + artifact_width
      return `${(count - 1) * 62 + 48}px`;
    }};
  }
`;

const Artifact = styled.div`
  position: absolute;
  top: -28px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
  transform: translateY(14px) scale(0.2);
  opacity: 0;
  transition: transform 0.65s cubic-bezier(0.175, 0.885, 0.32, 1.275),
    opacity 0.55s ease, box-shadow 0.35s;
  box-shadow: 0 4px 22px -4px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(10px);
  overflow: visible;

  ${CardContainer}:hover & {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  &:hover {
    transform: translateY(-8px) scale(1.15);
    box-shadow: 0 12px 30px -6px rgba(0, 0, 0, 0.35);
  }

  svg {
    width: 22px;
    height: 22px;
    stroke: #fff;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
  }

  /* Dynamic positioning based on count and index */
  ${props => {
    const count = Math.min(props.$count || 5, 5);
    const index = props.$index || 0;
    
    if (count === 1) {
      return `left: 0;`;
    }
    
    const spacing = window.innerWidth <= 520 ? 62 : 70;
    // Center the artifacts: start from 0 since container is already centered
    return `left: ${index * spacing}px;`;
  }}

  /* Colors for different artifacts */
  &:nth-child(2) {
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
    transition-delay: 0.08s;
  }

  &:nth-child(3) {
    background: linear-gradient(135deg, #4ecdc4, #6dd5ed);
    transition-delay: 0.16s;
  }

  &:nth-child(4) {
    background: linear-gradient(135deg, #45b7d1, #6dd5ed);
    transition-delay: 0.24s;
  }

  &:nth-child(5) {
    background: linear-gradient(135deg, #f9ca24, #f0932b);
    transition-delay: 0.32s;
  }

  &:nth-child(6) {
    background: linear-gradient(135deg, #eb4d4b, #f0932b);
    transition-delay: 0.4s;
  }
`;

const Pop = styled.div`
  position: absolute;
  left: 50%;
  top: ${props => props.$flipped ? 'calc(100% + 16px)' : '-190px'};
  width: 280px;
  padding: 20px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 60px -12px rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.6);
  opacity: ${props => props.$active ? 1 : 0};
  transform: translate(-50%) scale(${props => props.$active ? 1 : 0.85});
  pointer-events: ${props => props.$active ? 'auto' : 'none'};
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  z-index: 100;
  transform-origin: ${props => props.$flipped ? 'top center' : 'bottom center'};
  will-change: transform, opacity;

  &:before {
    content: '';
    position: absolute;
    left: 50%;
    ${props => props.$flipped ? 'top: -10px;' : 'bottom: -10px;'}
    transform: translateX(-50%) rotate(${props => props.$flipped ? '-45deg' : '45deg'});
    width: 18px;
    height: 18px;
    background: inherit;
    backdrop-filter: inherit;
    border: inherit;
    ${props => props.$flipped ? 
      'border-bottom: none; border-right: none;' : 
      'border-top: none; border-left: none;'
    }
    border-radius: 4px;
  }

  h3 {
    margin: 0 0 4px;
    font-size: 16px;
    font-weight: 600;
    color: #222;
  }

  .sub {
    margin: 0 0 10px;
    font-size: 12px;
    color: #666;
  }

  p {
    margin: 0 0 14px;
    font-size: 14px;
    line-height: 1.44;
    color: #555;
  }

  button {
    width: 100%;
    padding: 10px 16px;
    border: none;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 6px 18px -6px rgba(102, 126, 234, 0.6);
    transition: transform 0.25s, box-shadow 0.25s;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 26px -8px rgba(102, 126, 234, 0.9);
    }
  }
`;

const Stats = styled.div`
  display: flex;
  gap: 18px;
  margin: 0 0 14px;
`;

const Stat = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #555;

  svg {
    width: 14px;
    height: 14px;
    opacity: 0.75;
  }
`;

const Gooey = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  filter: blur(12px) contrast(1.1);
`;

const Blob = styled.div`
  position: absolute;
  top: -10px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  animation: ${blob} 4.5s ease-in-out infinite;
  opacity: 0;

  ${CardContainer}:hover & {
    opacity: 1;
  }

  &:nth-child(1) {
    left: 20px;
  }

  &:nth-child(2) {
    left: 130px;
    animation-delay: 0.9s;
  }

  &:nth-child(3) {
    left: 240px;
    animation-delay: 1.8s;
  }
`;

export const MagicCard = ({
  // Content props
  title = "Desert Safari",
  subtitle = "The most popular of all our safaris,\nattracting global adventurers",
  headerText = "Dubaï",
  
  // Theme and styling props
  theme = defaultTheme,
  background,
  backgroundImage,
  backgroundVideo,
  backgroundVideoObjectFit = "cover", // New prop for video object-fit
  backgroundVideoOpacity = 1, // New prop for video opacity
  backgroundVideoFilter = "none", // New prop for video filter effects
  backgroundVideoTransform = "none", // New prop for video transform
  backgroundVideoAutoPlay = true, // New prop for video autoplay
  backgroundVideoMuted = true, // New prop for video muted
  backgroundVideoLoop = true, // New prop for video loop
  backgroundVideoControls = false, // New prop for video controls
  width = "400px",
  height = "600px",
  mobileWidth = "340px",
  mobileHeight = "560px",
  borderRadius = "32px",
  fontFamily = "'Inter', system-ui, sans-serif",
  
  // Component visibility props
  hidden = false,
  showWeather = true,
  showHeader = true,
  showModel = true,
  showJewelry = true,
  showDunes = true,
  showParticles = true,
  showArtifacts = true,
  showShimmer = true,
  showCursorLight = true,
  showGooeyWaves = true, // New prop to control gooey blob waves
  
  // Weather props
  weatherTextColor = "#000",
  location = "Dubai",
  timezone = 4, // Dubai UTC+4
  
  // Header props
  headerTop = "40px",
  headerLeft = "40px",
  headerFontSize = "72px",
  headerFontWeight = "300",
  headerLetterSpacing = "-2px",
  headerColor,
  headerMobileTop = "34px",
  headerMobileLeft = "30px",
  headerMobileFontSize = "56px",
  
  // Model props
  modelTop = "160px",
  modelWidth = "300px",
  modelHeight = "280px",
  modelBackground,
  modelBackgroundImage,
  jewelryBackground,
  
  // Dunes props
  dunesHeight = "200px",
  dunesBackground,
  dunesBackgroundImage,
  dunesOverlayOpacity = "0.7",
  
  // Title props
  titleFontSize = "48px",
  titleFontWeight = "600",
  titleLetterSpacing = "-1px",
  titleColor,
  titleMobileFontSize = "42px",
  
  // Subtitle props
  subtitleFontSize = "18px",
  subtitleColor,
  subtitleLineHeight = "1.4",
  
  // Particle props
  particleSize = "4px",
  particleColor = "rgba(255, 255, 255, 0.65)",
  particleDuration = "6s",
  
  // Artifacts data
  artifacts = [],
  
  // Event handlers
  onCardClick,
  onArtifactClick,
  onCtaClick,
  
  // Custom styles
  customStyles = {},
  className = "",
  
  // Accessibility
  ariaLabel = "Interactive magic card",
}) => {
  const cardRef = useRef(null);
  const cursorRef = useRef(null);
  const dubaiRef = useRef(null);
  const modelWrapRef = useRef(null);
  const contentRef = useRef(null);
  const dunesRef = useRef(null);
  const artifactsRef = useRef(null);
  const jewelRef = useRef(null);

  const [time, setTime] = useState('--:--');
  const [hover, setHover] = useState(false);
  const [needsFrame, setNeedsFrame] = useState(false);
  const [nx, setNx] = useState(0);
  const [ny, setNy] = useState(0);
  const [rect, setRect] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const [popFlipped, setPopFlipped] = useState({});
  const [activePopup, setActivePopup] = useState(null);
  const popupTimerRef = useRef(null);

  // Auto-hide elements when video background is present
  const hasVideoBackground = Boolean(backgroundVideo);
  const effectiveShowWeather = hasVideoBackground ? true : showWeather; // Weather can stay
  const effectiveShowHeader = hasVideoBackground ? false : showHeader;
  const effectiveShowModel = hasVideoBackground ? false : showModel;
  const effectiveShowJewelry = hasVideoBackground ? false : showJewelry;
  const effectiveShowDunes = hasVideoBackground ? false : showDunes;
  const effectiveShowParticles = hasVideoBackground ? true : showParticles; // Keep subtle particles
  const effectiveShowShimmer = hasVideoBackground ? true : showShimmer; // Keep subtle shimmer
  const effectiveShowCursorLight = hasVideoBackground ? false : showCursorLight;
  const effectiveShowGooeyWaves = hasVideoBackground ? false : showGooeyWaves; // Also hide gooey waves for video

  // Memoize refs array to prevent recreation on every render
  const elementRefs = useMemo(() => [
    dubaiRef, modelWrapRef, contentRef, dunesRef, artifactsRef, jewelRef
  ], []);

  // Update clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const localTime = new Date(utc + timezone * 3600000);
      const h = String(localTime.getHours()).padStart(2, '0');
      const m = String(localTime.getMinutes()).padStart(2, '0');
      setTime(`${h}:${m}`);
    };

    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, [timezone]);

  // Handle pointer movement with throttling
  const handlePointerMove = useCallback((e) => {
    if (!hover || !cardRef.current) return;
    
    const newNx = (e.clientX - rect.left) / rect.width;
    const newNy = (e.clientY - rect.top) / rect.height;
    setNx(newNx);
    setNy(newNy);
    setNeedsFrame(true);
  }, [hover, rect]);

  // Apply transformations with optimized calculations
  useEffect(() => {
    if (!needsFrame) return;
    
    const applyTransforms = () => {
      setNeedsFrame(false);
      const cx = nx - 0.5;
      const cy = ny - 0.5;
      const rx = cy * 15;
      const ry = cx * -15;

      // Use transform strings for better performance
      const transforms = {
        card: `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`,
        dubai: `translate(${cx * 5}px, ${cy * 5}px)`,
        modelWrap: `translateX(-50%) translate(${cx * 10}px, ${cy * 10}px)`,
        content: `translate(${cx * 8}px, ${cy * 8}px)`,
        dunes: `translate(${cx * 3}px, ${cy * 3}px)`,
        artifacts: `translate(-50%, 0) translate(${cx * 10}px, ${cy * 10}px)`,
        jewel: `translate(${cx * 14}px, ${cy * 14}px)`,
        cursor: `translate3d(${(nx * rect.width) - 110}px, ${(ny * rect.height) - 110}px, 0)`
      };

      // Apply transforms efficiently
      if (cardRef.current) cardRef.current.style.transform = transforms.card;
      if (dubaiRef.current) dubaiRef.current.style.transform = transforms.dubai;
      if (modelWrapRef.current) modelWrapRef.current.style.transform = transforms.modelWrap;
      if (contentRef.current) contentRef.current.style.transform = transforms.content;
      if (dunesRef.current) dunesRef.current.style.transform = transforms.dunes;
      if (artifactsRef.current) artifactsRef.current.style.transform = transforms.artifacts;
      if (jewelRef.current) jewelRef.current.style.transform = transforms.jewel;
      if (cursorRef.current) cursorRef.current.style.transform = transforms.cursor;
    };

    requestAnimationFrame(applyTransforms);
  }, [needsFrame, nx, ny, rect]);

  // Handle pointer enter with optimization
  const handlePointerEnter = useCallback((e) => {
    if (!cardRef.current) return;
    
    const newRect = cardRef.current.getBoundingClientRect();
    setRect(newRect);
    setHover(true);
    
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '1';
    }
    
    handlePointerMove(e);
  }, [handlePointerMove]);

  // Handle pointer leave with cleanup
  const handlePointerLeave = useCallback(() => {
    setHover(false);
    
    if (cursorRef.current) {
      cursorRef.current.style.opacity = '0';
    }
    
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1100px)';
    }
    
    // Reset all transforms efficiently
    elementRefs.forEach(ref => {
      if (ref.current) {
        ref.current.style.transform = '';
      }
    });
  }, [elementRefs]);

  // Optimized breathing animation
  useEffect(() => {
    let breatheT = 0;
    let animationId;
    
    const breathe = () => {
      if (!hover && cardRef.current) {
        breatheT += 0.01; // Slightly slower for smoother animation
        cardRef.current.style.transform = `perspective(1100px) translateZ(${Math.sin(breatheT) * 1.5}px)`;
      }
      animationId = requestAnimationFrame(breathe);
    };
    
    animationId = requestAnimationFrame(breathe);
    return () => cancelAnimationFrame(animationId);
  }, [hover]);

  // Handle window resize with debouncing
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (cardRef.current) {
          setRect(cardRef.current.getBoundingClientRect());
        }
      }, 100);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  // Detect popup position and flip if necessary
  const checkPopupPosition = useCallback((artifactIndex) => {
    const artifactElement = document.querySelector(`[data-artifact-index="${artifactIndex}"]`);
    if (!artifactElement) return false;

    const rect = artifactElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const popupHeight = 300; // Approximate popup height
    
    // If popup would go above viewport, flip it
    const shouldFlip = rect.top - popupHeight < 20;
    
    setPopFlipped(prev => ({
      ...prev,
      [artifactIndex]: shouldFlip
    }));
    
    return shouldFlip;
  }, []);

  // Handle popup show with immediate display
  const handlePopupShow = useCallback((artifactIndex) => {
    // Clear any existing timer
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
      popupTimerRef.current = null;
    }
    
    // Check and set popup position
    checkPopupPosition(artifactIndex);
    
    // Show the popup immediately
    setActivePopup(artifactIndex);
  }, [checkPopupPosition]);

  // Handle popup hide with delay
  const handlePopupHide = useCallback(() => {
    // Clear any existing timer
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
    }
    
    // Add delay before hiding
    popupTimerRef.current = setTimeout(() => {
      setActivePopup(null);
      popupTimerRef.current = null;
    }, 300); // 300ms delay before hiding
  }, []);

  // Keep popup open when hovering over it
  const handlePopupMouseEnter = useCallback(() => {
    // Clear any pending hide timer
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
      popupTimerRef.current = null;
    }
  }, []);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (popupTimerRef.current) {
        clearTimeout(popupTimerRef.current);
      }
    };
  }, []);

  // Default artifacts if none provided
  const defaultArtifacts = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "Desert Resort",
      subtitle: "Luxury Accommodation",
      description: "5‑star comfort, panoramic dunes and indulgent amenities for discerning travelers.",
      stats: [
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
        ), value: "4.9/5" },
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        ), value: "250+" }
      ],
      cta: "Book Now"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5" />
          <path d="M5 12l-2 5h18l-2-5" />
          <path d="M5 12h14" />
        </svg>
      ),
      title: "Bedouin Feast",
      subtitle: "Traditional Cuisine",
      description: "Authentic Middle Eastern courses served alfresco beneath a velvet starlit sky.",
      stats: [
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
        ), value: "4.8/5" },
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        ), value: "3h" }
      ],
      cta: "Reserve Table"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Dune Adventures",
      subtitle: "Desert Activities",
      description: "Sandboarding descents, camel treks & 4×4 thrills across undulating gold.",
      stats: [
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
        ), value: "4.9/5" },
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        ), value: "6h" }
      ],
      cta: "Book Adventure"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16 10 8" />
        </svg>
      ),
      title: "Cultural Show",
      subtitle: "Entertainment",
      description: "Dance, folklore, fire artistry and rhythmic drumming ignite the night.",
      stats: [
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
        ), value: "4.7/5" },
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        ), value: "2h" }
      ],
      cta: "Get Tickets"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2" />
          <path d="M12 21v-2" />
          <path d="M4.22 4.22l1.42 1.42" />
          <path d="M18.36 18.36l-1.42-1.42" />
          <path d="M1 12h2" />
          <path d="M21 12h-2" />
          <path d="M4.22 19.78l1.42-1.42" />
          <path d="M18.36 5.64l-1.42 1.42" />
        </svg>
      ),
      title: "Stargazing",
      subtitle: "Night Experience",
      description: "Peer through pro telescopes while guides narrate constellations & lore.",
      stats: [
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
          </svg>
        ), value: "4.9/5" },
        { icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        ), value: "4h" }
      ],
      cta: "Join Session"
    }
  ];

  const displayArtifacts = artifacts.length > 0 ? artifacts : defaultArtifacts;
  const hasArtifacts = showArtifacts && displayArtifacts.length > 0;

  return (
    <CardContainer
      ref={cardRef}
      className={className}
      style={customStyles}
      onMouseMove={handlePointerMove}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      onClick={onCardClick}
      aria-label={ariaLabel}
      $width={width}
      $height={height}
      $mobileWidth={mobileWidth}
      $mobileHeight={mobileHeight}
      $borderRadius={borderRadius}
      $background={background}
      $backgroundImage={backgroundImage}
      $fontFamily={fontFamily}
      $hidden={hidden}
      $hasVideoBackground={hasVideoBackground} // Pass this prop to styled-component
      $hasArtifacts={hasArtifacts} // Pass artifacts visibility to styled-component
    >
      {hasVideoBackground && (
        <VideoBackground
          src={backgroundVideo}
          autoPlay={backgroundVideoAutoPlay}
          muted={backgroundVideoMuted}
          loop={backgroundVideoLoop}
          controls={backgroundVideoControls}
          $objectFit={backgroundVideoObjectFit}
          $opacity={backgroundVideoOpacity}
          $filter={backgroundVideoFilter}
          $transform={backgroundVideoTransform}
        />
      )}
      <ContentWrapper>
        {effectiveShowCursorLight && <CursorLight ref={cursorRef} />}
        {effectiveShowShimmer && <Shimmer />}

        <Weather $show={effectiveShowWeather} $textColor={weatherTextColor}>
          <WeatherIcon>
            <Sun />
            <Cloud />
          </WeatherIcon>
          <div>
            <Time>{time}</Time>
            <Location>{location}</Location>
          </div>
        </Weather>

        <Dubai
          ref={dubaiRef}
          $show={effectiveShowHeader}
          $top={headerTop}
          $left={headerLeft}
          $fontSize={headerFontSize}
          $fontWeight={headerFontWeight}
          $letterSpacing={headerLetterSpacing}
          $color={headerColor}
          $mobileTop={headerMobileTop}
          $mobileLeft={headerMobileLeft}
          $mobileFontSize={headerMobileFontSize}
        >
          {headerText}
        </Dubai>

        <ModelWrap
          ref={modelWrapRef}
          $show={effectiveShowModel}
          $top={modelTop}
          $width={modelWidth}
          $height={modelHeight}
        >
          <Model $background={modelBackground} $backgroundImage={modelBackgroundImage}>
            <Jewelry ref={jewelRef} $show={effectiveShowJewelry} $background={jewelryBackground} />
          </Model>
        </ModelWrap>

        <Dunes
          ref={dunesRef}
          $show={effectiveShowDunes}
          $height={dunesHeight}
          $background={dunesBackground}
          $backgroundImage={dunesBackgroundImage}
          $overlayOpacity={dunesOverlayOpacity}
        >
          <Ripples />
        </Dunes>

        <Content ref={contentRef}>
          <Title
            $fontSize={titleFontSize}
            $fontWeight={titleFontWeight}
            $letterSpacing={titleLetterSpacing}
            $color={titleColor}
            $mobileFontSize={titleMobileFontSize}
          >
            {title}
          </Title>
          <Subtitle
            $fontSize={subtitleFontSize}
            $color={subtitleColor}
            $lineHeight={subtitleLineHeight}
          >
            {subtitle}
          </Subtitle>
        </Content>

        {showArtifacts && displayArtifacts.length > 0 && (
          <Artifacts ref={artifactsRef} $show={showArtifacts} $artifactCount={displayArtifacts.length}>
            {displayArtifacts.slice(0, 5).map((artifact, index) => (
              <Artifact
                key={index}
                data-artifact-index={index}
                $count={displayArtifacts.length}
                $index={index}
                style={{ background: artifact.color }}
                onMouseEnter={() => handlePopupShow(index)}
                onMouseLeave={handlePopupHide}
                onFocus={() => handlePopupShow(index)}
                onClick={() => onArtifactClick && onArtifactClick(artifact, index)}
              >
                {artifact.icon}
                <Pop 
                  $flipped={popFlipped[index]} 
                  $active={activePopup === index}
                  onMouseEnter={handlePopupMouseEnter}
                  onMouseLeave={handlePopupHide}
                >
                  <h3>{artifact.title}</h3>
                  {artifact.subtitle && <div className="sub">{artifact.subtitle}</div>}
                  {artifact.stats && (
                    <Stats>
                      {artifact.stats.map((stat, i) => (
                        <Stat key={i}>
                          {stat.icon}
                          <span>{stat.value}</span>
                        </Stat>
                      ))}
                    </Stats>
                  )}
                  <p>{artifact.description}</p>
                  {artifact.cta && <button onClick={() => onArtifactClick && onArtifactClick(artifact, index)}>{artifact.cta}</button>}
                </Pop>
              </Artifact>
            ))}
          </Artifacts>
        )}

        <CTA onClick={onCtaClick}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </CTA>

        <Floating $show={effectiveShowParticles}>
          <Particle $size={particleSize} $color={particleColor} $duration={particleDuration} />
          <Particle $size={particleSize} $color={particleColor} $duration={particleDuration} />
          <Particle $size={particleSize} $color={particleColor} $duration={particleDuration} />
        </Floating>

        {effectiveShowGooeyWaves && (
          <Gooey>
            <Blob />
            <Blob />
            <Blob />
          </Gooey>
        )}
      </ContentWrapper>
    </CardContainer>
  );
};

export default MagicCard;
