import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { MagicCard } from './components/MagicCard';

const videoSrc = "/testDubai.mp4";

const CosmicRobotHeroSection = () => {
  const mountRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mountRef.current) return; // Early return if ref is not available
    
    let animationFrameId; // To hold the animation frame request ID

    // Scene setup
    const scene = new THREE.Scene();
    
    // Create starfield background
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const starsPositions = new Float32Array(starsCount * 3);
    const starsSizes = new Float32Array(starsCount);
    
    for (let i = 0; i < starsCount * 3; i += 3) {
      starsPositions[i] = (Math.random() - 0.5) * 2000;
      starsPositions[i + 1] = (Math.random() - 0.5) * 2000;
      starsPositions[i + 2] = (Math.random() - 0.5) * 2000;
      starsSizes[i / 3] = Math.random() * 2 + 0.5;
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    starsGeometry.setAttribute('size', new THREE.BufferAttribute(starsSizes, 1));
    
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1,
      transparent: true,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });
    
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);
    
    // Add cosmic nebula
    const nebulaMaterial = new THREE.SpriteMaterial({
      color: 0x5050ff,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending
    });
    
    for (let i = 0; i < 20; i++) {
      const nebula = new THREE.Sprite(nebulaMaterial);
      nebula.scale.set(100 + Math.random() * 100, 100 + Math.random() * 100, 1);
      nebula.position.set(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200
      );
      scene.add(nebula);
    }
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
    camera.position.set(0, 2, 10);
    
    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    
    // Add renderer to DOM
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
    }
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0x101020, 0.5);
    scene.add(ambientLight);
    
    // Main godly light from above (Zeus-like)
    const mainLight = new THREE.SpotLight(0xeeeeff, 2, 100, Math.PI / 4, 0.5, 1);
    mainLight.position.set(0, 20, 0);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    scene.add(mainLight);
    
    // Zeus lightning light flashes
    const lightningLight1 = new THREE.PointLight(0x80a0ff, 0, 30);
    lightningLight1.position.set(5, 8, 0);
    scene.add(lightningLight1);
    
    const lightningLight2 = new THREE.PointLight(0xa0c0ff, 0, 30);
    lightningLight2.position.set(-5, 10, 5);
    scene.add(lightningLight2);
    
    // Blue/cyan glow for the robot
    const robotGlow = new THREE.PointLight(0x00ffff, 1.5, 10);
    robotGlow.position.set(0, 0, 0);
    scene.add(robotGlow);
    
    // Create microchip platform
    const chipGroup = new THREE.Group();
    scene.add(chipGroup);
    
    // Main microchip body
    const chipGeometry = new THREE.BoxGeometry(6, 0.4, 6);
    const chipMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0x111122, 
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x111122,
      emissiveIntensity: 0.2
    });
    const chip = new THREE.Mesh(chipGeometry, chipMaterial);
    chip.position.y = -3;
    chip.receiveShadow = true;
    chipGroup.add(chip);
    
    // Circuit traces on chip
    const circuitGeometry = new THREE.PlaneGeometry(5.8, 5.8);
    const circuitMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x00c0ff, 
      wireframe: true,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide
    });
    const circuitTraces = new THREE.Mesh(circuitGeometry, circuitMaterial);
    circuitTraces.rotation.x = -Math.PI / 2;
    circuitTraces.position.y = -2.79;
    chipGroup.add(circuitTraces);
    
    // Create processor components on the chip
    const createChipComponents = () => {
      // Processor components
      const componentsMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x444466,
        metalness: 0.9,
        roughness: 0.3
      });
      
      // Main CPU
      const cpuGeometry = new THREE.BoxGeometry(1.5, 0.2, 1.5);
      const cpu = new THREE.Mesh(cpuGeometry, componentsMaterial);
      cpu.position.set(0, -2.85, 0);
      chipGroup.add(cpu);
      
      // Memory modules
      for (let i = 0; i < 4; i++) {
        const memoryGeometry = new THREE.BoxGeometry(0.8, 0.1, 0.3);
        const memory = new THREE.Mesh(memoryGeometry, componentsMaterial);
        const angle = (i / 4) * Math.PI * 2;
        memory.position.set(
          Math.cos(angle) * 2,
          -2.85,
          Math.sin(angle) * 2
        );
        memory.rotation.y = angle + Math.PI/2;
        chipGroup.add(memory);
      }
      
      // Supporting components
      for (let i = 0; i < 12; i++) {
        const size = 0.2 + Math.random() * 0.3;
        const compGeometry = new THREE.BoxGeometry(size, 0.08, size);
        const component = new THREE.Mesh(compGeometry, componentsMaterial);
        
        // Place in a ring around CPU
        const angle = (i / 12) * Math.PI * 2;
        const distance = 1.0 + Math.random() * 1.5;
        
        component.position.set(
          Math.cos(angle) * distance,
          -2.85,
          Math.sin(angle) * distance
        );
        
        component.rotation.y = Math.random() * Math.PI;
        chipGroup.add(component);
      }
    };
    
    createChipComponents();
    
    // Add "AI" text to the chip
    const createAIText = () => {
      // Create a canvas for the text
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.width = 512;
      canvas.height = 512;
      
      // Draw text
      context.fillStyle = '#000000';
      context.fillRect(0, 0, canvas.width, canvas.height);
      
      context.font = 'Bold 180px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      
      // Main text
      context.fillStyle = '#00ffff';
      context.fillText('AI', canvas.width/2, canvas.height/2);
      
      // Glowing effect
      context.shadowBlur = 20;
      context.shadowColor = '#00ffff';
      context.fillText('AI', canvas.width/2, canvas.height/2);
      
      // Create texture
      const texture = new THREE.CanvasTexture(canvas);
      
      // Create material using the texture
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.9
      });
      
      // Create a plane with the texture
      const geometry = new THREE.PlaneGeometry(1.8, 1.8);
      const textMesh = new THREE.Mesh(geometry, material);
      
      // Position the text on top of the chip
      textMesh.position.set(0, -2.78, 0);
      textMesh.rotation.x = -Math.PI / 2;
      
      chipGroup.add(textMesh);
    };
    
    createAIText();
    
    // Additional chip details - connecting lines
    const createConnectingLines = () => {
      for (let i = 0; i < 8; i++) {
        const lineGeometry = new THREE.BoxGeometry(0.05, 0.01, 5);
        const lineMaterial = new THREE.MeshBasicMaterial({ 
          color: 0x00ffff, 
          transparent: true, 
          opacity: 0.6 
        });
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        
        const angle = (i / 8) * Math.PI * 2;
        line.position.y = -2.79;
        line.rotation.y = angle;
        chipGroup.add(line);
      }
    };
    
    createConnectingLines();
    
    // Create cosmic energy pillar from platform to robot
    const pillarGeometry = new THREE.CylinderGeometry(0.5, 1.5, 3, 16);
    const pillarMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x60a0ff, 
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const energyPillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
    energyPillar.position.y = -1.5;
    scene.add(energyPillar);
    
    // Create advanced robot
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);
    
    // Realistic robot construction - Head
    const headGroup = new THREE.Group();
    robotGroup.add(headGroup);
    
    const skullGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const robotMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0xdedede, 
      metalness: 0.9,
      roughness: 0.2,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const skull = new THREE.Mesh(skullGeometry, robotMaterial);
    skull.position.y = 1.2;
    skull.castShadow = true;
    headGroup.add(skull);
    
    // Face plate
    const faceGeometry = new THREE.SphereGeometry(0.48, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const faceMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0xe0e0e0, 
      metalness: 0.9,
      roughness: 0.1
    });
    const face = new THREE.Mesh(faceGeometry, faceMaterial);
    face.position.y = 1.2;
    face.rotation.x = Math.PI / 2;
    face.castShadow = true;
    headGroup.add(face);
    
    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const eyeMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x40c0ff, 
      emissive: 0x40c0ff,
      emissiveIntensity: 1
    });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.2, 1.3, 0.4);
    headGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.2, 1.3, 0.4);
    headGroup.add(rightEye);
    
    // Head details
    const headDetailGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.2, 8);
    const headDetailMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0x888899, 
      metalness: 0.9,
      roughness: 0.3
    });
    
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const detail = new THREE.Mesh(headDetailGeometry, headDetailMaterial);
      detail.position.set(
        Math.cos(angle) * 0.45,
        1.4,
        Math.sin(angle) * 0.45
      );
      detail.rotation.x = Math.PI / 2;
      headGroup.add(detail);
    }
    
    // Neck
    const neckGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.3, 16);
    const neck = new THREE.Mesh(neckGeometry, robotMaterial);
    neck.position.y = 0.85;
    neck.castShadow = true;
    robotGroup.add(neck);
    
    // Body
    const torsoGroup = new THREE.Group();
    robotGroup.add(torsoGroup);
    
    const upperBodyGeometry = new THREE.CylinderGeometry(0.6, 0.55, 0.5, 16);
    const upperBody = new THREE.Mesh(upperBodyGeometry, robotMaterial);
    upperBody.position.y = 0.5;
    upperBody.castShadow = true;
    torsoGroup.add(upperBody);
    
    const lowerBodyGeometry = new THREE.CylinderGeometry(0.55, 0.5, 0.5, 16);
    const lowerBody = new THREE.Mesh(lowerBodyGeometry, robotMaterial);
    lowerBody.position.y = 0;
    lowerBody.castShadow = true;
    torsoGroup.add(lowerBody);
    
    // Core energy source
    const coreGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    const coreMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x60e0ff, 
      transparent: true,
      opacity: 0.9
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    core.position.y = 0.3;
    core.position.z = 0.25;
    torsoGroup.add(core);
    
    // Lotus legs
    const upperLegGeometry = new THREE.CylinderGeometry(0.15, 0.12, 0.8, 16);
    const lowerLegGeometry = new THREE.CylinderGeometry(0.12, 0.1, 0.8, 16);
    const footGeometry = new THREE.SphereGeometry(0.12, 16, 8);
    
    // Left leg
    const leftUpperLeg = new THREE.Mesh(upperLegGeometry, robotMaterial);
    leftUpperLeg.position.set(-0.3, -0.3, 0);
    leftUpperLeg.rotation.z = Math.PI / 4;
    leftUpperLeg.castShadow = true;
    robotGroup.add(leftUpperLeg);
    
    const leftLowerLeg = new THREE.Mesh(lowerLegGeometry, robotMaterial);
    leftLowerLeg.position.set(-0.75, -0.3, 0.4);
    leftLowerLeg.rotation.x = Math.PI / 4;
    leftLowerLeg.rotation.z = -Math.PI / 6;
    leftLowerLeg.castShadow = true;
    robotGroup.add(leftLowerLeg);
    
    const leftFoot = new THREE.Mesh(footGeometry, robotMaterial);
    leftFoot.position.set(-0.9, -0.1, 0.8);
    leftFoot.castShadow = true;
    robotGroup.add(leftFoot);
    
    // Right leg
    const rightUpperLeg = new THREE.Mesh(upperLegGeometry, robotMaterial);
    rightUpperLeg.position.set(0.3, -0.3, 0);
    rightUpperLeg.rotation.z = -Math.PI / 4;
    rightUpperLeg.castShadow = true;
    robotGroup.add(rightUpperLeg);
    
    const rightLowerLeg = new THREE.Mesh(lowerLegGeometry, robotMaterial);
    rightLowerLeg.position.set(0.75, -0.3, 0.4);
    rightLowerLeg.rotation.x = Math.PI / 4;
    rightLowerLeg.rotation.z = Math.PI / 6;
    rightLowerLeg.castShadow = true;
    robotGroup.add(rightLowerLeg);
    
    const rightFoot = new THREE.Mesh(footGeometry, robotMaterial);
    rightFoot.position.set(0.9, -0.1, 0.8);
    rightFoot.castShadow = true;
    robotGroup.add(rightFoot);
    
    // Arms
    const shoulderGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    const upperArmGeometry = new THREE.CylinderGeometry(0.12, 0.1, 0.6, 16);
    const lowerArmGeometry = new THREE.CylinderGeometry(0.1, 0.08, 0.6, 16);
    const handGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    
    // Left arm group
    const leftArmGroup = new THREE.Group();
    robotGroup.add(leftArmGroup);
    
    const leftShoulder = new THREE.Mesh(shoulderGeometry, robotMaterial);
    leftShoulder.position.set(-0.6, 0.5, 0);
    leftShoulder.castShadow = true;
    leftArmGroup.add(leftShoulder);
    
    const leftUpperArm = new THREE.Mesh(upperArmGeometry, robotMaterial);
    leftUpperArm.position.set(-0.9, 0.3, 0);
    leftUpperArm.rotation.z = Math.PI / 2;
    leftUpperArm.castShadow = true;
    leftArmGroup.add(leftUpperArm);
    
    const leftLowerArm = new THREE.Mesh(lowerArmGeometry, robotMaterial);
    leftLowerArm.position.set(-1.4, 0.25, 0.1);
    leftLowerArm.rotation.x = -Math.PI / 6;
    leftLowerArm.rotation.z = Math.PI / 4;
    leftLowerArm.castShadow = true;
    leftArmGroup.add(leftLowerArm);
    
    const leftHand = new THREE.Mesh(handGeometry, robotMaterial);
    leftHand.position.set(-1.7, 0.4, 0.2);
    leftHand.scale.set(1, 0.6, 0.4);
    leftHand.castShadow = true;
    leftArmGroup.add(leftHand);
    
    // Right arm group
    const rightArmGroup = new THREE.Group();
    robotGroup.add(rightArmGroup);
    
    const rightShoulder = new THREE.Mesh(shoulderGeometry, robotMaterial);
    rightShoulder.position.set(0.6, 0.5, 0);
    rightShoulder.castShadow = true;
    rightArmGroup.add(rightShoulder);
    
    const rightUpperArm = new THREE.Mesh(upperArmGeometry, robotMaterial);
    rightUpperArm.position.set(0.9, 0.3, 0);
    rightUpperArm.rotation.z = -Math.PI / 2;
    rightUpperArm.castShadow = true;
    rightArmGroup.add(rightUpperArm);
    
    const rightLowerArm = new THREE.Mesh(lowerArmGeometry, robotMaterial);
    rightLowerArm.position.set(1.4, 0.25, 0.1);
    rightLowerArm.rotation.x = -Math.PI / 6;
    rightLowerArm.rotation.z = -Math.PI / 4;
    rightLowerArm.castShadow = true;
    rightArmGroup.add(rightLowerArm);
    
    const rightHand = new THREE.Mesh(handGeometry, robotMaterial);
    rightHand.position.set(1.7, 0.4, 0.2);
    rightHand.scale.set(1, 0.6, 0.4);
    rightHand.castShadow = true;
    rightArmGroup.add(rightHand);
    
    // Create lightning bolts (Zeus-like)
    const createLightning = (startPoint, endPoint, branches, color) => {
      const points = [];
      points.push(new THREE.Vector3(startPoint.x, startPoint.y, startPoint.z));
      
      // Create zigzag path
      let currentPoint = new THREE.Vector3(startPoint.x, startPoint.y, startPoint.z);
      const direction = new THREE.Vector3().subVectors(endPoint, startPoint).normalize();
      const distance = startPoint.distanceTo(endPoint);
      const segments = Math.floor(distance * 2);
      
      for (let i = 1; i < segments; i++) {
        const ratio = i / segments;
        // Linear interpolation with zigzag
        const newPoint = new THREE.Vector3(
          startPoint.x + direction.x * distance * ratio + (Math.random() - 0.5) * 0.5,
          startPoint.y + direction.y * distance * ratio + (Math.random() - 0.5) * 0.5,
          startPoint.z + direction.z * distance * ratio + (Math.random() - 0.5) * 0.5
        );
        points.push(newPoint);
        currentPoint = newPoint;
        
        // Add branches
        if (branches > 0 && i % 3 === 0 && Math.random() > 0.7) {
          const branchEndPoint = new THREE.Vector3(
            currentPoint.x + (Math.random() - 0.5) * 2,
            currentPoint.y + (Math.random() - 0.5) * 2,
            currentPoint.z + (Math.random() - 0.5) * 2
          );
          const branchLightning = createLightning(currentPoint, branchEndPoint, branches - 1, color);
          scene.add(branchLightning);
        }
      }
      
      points.push(new THREE.Vector3(endPoint.x, endPoint.y, endPoint.z));
      
      // Create lightning geometry
      const lightningGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const lightningMaterial = new THREE.LineBasicMaterial({ 
        color: color,
        transparent: true,
        opacity: 0.8,
        linewidth: 3
      });
      return new THREE.Line(lightningGeometry, lightningMaterial);
    };
    
    const lightnings = [];
    
    // Create cosmic energy waves
    const waveCount = 8;
    const waves = [];
    
    for (let i = 0; i < waveCount; i++) {
      const waveGeometry = new THREE.TorusGeometry(i * 0.3 + 0.8, 0.03, 16, 50);
      const waveMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x4080ff, 
        transparent: true,
        opacity: 0.5 - (i * 0.05),
        blending: THREE.AdditiveBlending
      });
      const wave = new THREE.Mesh(waveGeometry, waveMaterial);
      wave.rotation.x = Math.PI / 2;
      wave.position.y = -2.75;
      scene.add(wave);
      waves.push(wave);
    }
    
    // Cosmic particles rising from platform
    const particlesCount = 100;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesPositions = new Float32Array(particlesCount * 3);
    const particlesSizes = new Float32Array(particlesCount);
    const particlesVelocities = [];
    
    for (let i = 0; i < particlesCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 3;
      
      particlesPositions[i * 3] = Math.cos(angle) * radius;
      particlesPositions[i * 3 + 1] = -2.75; // Start at platform height
      particlesPositions[i * 3 + 2] = Math.sin(angle) * radius;
      
      particlesSizes[i] = Math.random() * 0.1 + 0.05;
      
      // Velocity for animation
      particlesVelocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: Math.random() * 0.05 + 0.02,
        z: (Math.random() - 0.5) * 0.02,
        life: Math.random() * 2 + 1
      });
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(particlesSizes, 1));
    
    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x60c0ff,
      size: 0.1,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);
    
    // Orbit camera slightly
    const cameraRadius = 12;
    let cameraAngle = 0;
    
    // Lightning timer
    let lightningTimer = 0;
    const lightningInterval = Math.random() * 2 + 1;
    
    // Animation loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;
      
      // Rotate robot slightly
      if (robotGroup) {
        robotGroup.rotation.y = Math.sin(time * 0.5) * 0.1;
        robotGroup.position.y = Math.sin(time * 2) * 0.05;
      }
      
      // Animate cosmic waves
      waves.forEach((wave, index) => {
        wave.rotation.z = time * 0.2 + index * 0.1;
        wave.scale.set(
          1 + Math.sin(time * 2 + index) * 0.1,
          1 + Math.sin(time * 2 + index) * 0.1,
          1
        );
      });
      
      // Animate particles
      const positions = particles.geometry.attributes.position.array;
      for (let i = 0; i < particlesCount; i++) {
        const velocity = particlesVelocities[i];
        
        positions[i * 3] += velocity.x;
        positions[i * 3 + 1] += velocity.y;
        positions[i * 3 + 2] += velocity.z;
        
        // Reset particle if it goes too high
        if (positions[i * 3 + 1] > 8) {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * 3;
          positions[i * 3] = Math.cos(angle) * radius;
          positions[i * 3 + 1] = -2.75;
          positions[i * 3 + 2] = Math.sin(angle) * radius;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
      
      // Animate stars
      if (starField) {
        starField.rotation.y = time * 0.001;
      }
      
      // Lightning effects
      lightningTimer += 0.016;
      if (lightningTimer > lightningInterval) {
        // Clear old lightning
        lightnings.forEach(lightning => scene.remove(lightning));
        lightnings.length = 0;
        
        // Create new lightning
        for (let i = 0; i < 3; i++) {
          const startPoint = new THREE.Vector3(
            (Math.random() - 0.5) * 10,
            8 + Math.random() * 5,
            (Math.random() - 0.5) * 10
          );
          const endPoint = new THREE.Vector3(
            (Math.random() - 0.5) * 6,
            -2,
            (Math.random() - 0.5) * 6
          );
          const lightning = createLightning(startPoint, endPoint, 2, 0x80c0ff);
          lightnings.push(lightning);
          scene.add(lightning);
        }
        
        // Flash lights
        lightningLight1.intensity = 5;
        lightningLight2.intensity = 4;
        
        // Reset timer
        lightningTimer = 0;
        
        // Fade lightning quickly
        setTimeout(() => {
          lightnings.forEach(lightning => {
            if (lightning.material) {
              lightning.material.opacity *= 0.5;
            }
          });
          lightningLight1.intensity = 0;
          lightningLight2.intensity = 0;
        }, 100);
      }
      
      // Orbit camera
      cameraAngle += 0.002;
      camera.position.x = Math.cos(cameraAngle) * cameraRadius;
      camera.position.z = Math.sin(cameraAngle) * cameraRadius;
      camera.lookAt(0, 0, 0);
      
      // Render scene
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };
    
    // Helper function to handle window resize
    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }
    };
    window.addEventListener('resize', handleResize);

    // Start animation loop
    animate();

    // Set loading to false after a delay to show the scene
    const timer = setTimeout(() => setLoading(false), 1500);

    // Cleanup function
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (renderer) {
        renderer.dispose();
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      clearTimeout(timer);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {loading && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'black', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100 }}>
          <div style={{ color: 'white', fontSize: '24px' }}>Loading Cosmic Scene...</div>
        </div>
      )}
      <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 2 }}>
        <MagicCard
          style={{ cursor: 'pointer' }}
          title="Cosmic Robot"
          subtitle="Exploring the digital universe\nwith advanced AI technology"
          titleColor="#ffffff"
          subtitleColor="#ffffff"
          weather="raining"
          backgroundVideo={videoSrc}
          backgroundVideoAutoPlay={true}
          backgroundVideoMuted={true}
          backgroundVideoLoop={true}
          backgroundVideoControls={false}
          location="Digital Space"
        />
      </div>
    </div>
  );
};

export default CosmicRobotHeroSection;