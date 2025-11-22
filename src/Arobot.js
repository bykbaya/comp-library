import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import './Arobot.css';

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
    
    // Create advanced robot with realistic proportions
    const robotGroup = new THREE.Group();
    scene.add(robotGroup);
    
    // Premium materials
    const chromeWhiteMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0xf0f0f5, 
      metalness: 0.95,
      roughness: 0.15,
      reflectivity: 1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.5
    });
    
    const darkMetalMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0x2a2a3a, 
      metalness: 0.9,
      roughness: 0.25,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2
    });
    
    const accentMetalMaterial = new THREE.MeshPhysicalMaterial({ 
      color: 0x4a5a7a, 
      metalness: 0.85,
      roughness: 0.3
    });
    
    const glowMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x00d9ff, 
      emissive: 0x00d9ff,
      emissiveIntensity: 2,
      transparent: true,
      opacity: 0.9
    });
    
    // HEAD - Realistic humanoid proportions
    const headGroup = new THREE.Group();
    robotGroup.add(headGroup);
    
    // Main head capsule
    const headGeometry = new THREE.CapsuleGeometry(0.35, 0.4, 32, 32);
    const head = new THREE.Mesh(headGeometry, chromeWhiteMaterial);
    head.position.y = 1.5;
    head.castShadow = true;
    headGroup.add(head);
    
    // Face plate with angular cut
    const facePlateShape = new THREE.Shape();
    facePlateShape.moveTo(-0.3, -0.25);
    facePlateShape.lineTo(0.3, -0.25);
    facePlateShape.lineTo(0.25, 0.25);
    facePlateShape.lineTo(-0.25, 0.25);
    facePlateShape.lineTo(-0.3, -0.25);
    
    const facePlateGeometry = new THREE.ExtrudeGeometry(facePlateShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 3
    });
    const facePlate = new THREE.Mesh(facePlateGeometry, darkMetalMaterial);
    facePlate.position.set(0, 1.55, 0.33);
    facePlate.castShadow = true;
    headGroup.add(facePlate);
    
    // Visor - single elegant strip
    const visorGeometry = new THREE.BoxGeometry(0.45, 0.1, 0.05);
    const visorMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x001a33,
      metalness: 0.3,
      roughness: 0.1,
      transparent: true,
      opacity: 0.95,
      transmission: 0.8,
      thickness: 0.5,
      emissive: 0x00d9ff,
      emissiveIntensity: 0.3
    });
    const visor = new THREE.Mesh(visorGeometry, visorMaterial);
    visor.position.set(0, 1.6, 0.38);
    headGroup.add(visor);
    
    // Glowing eyes behind visor
    const eyeGeometry = new THREE.CircleGeometry(0.04, 16);
    const leftEye = new THREE.Mesh(eyeGeometry, glowMaterial);
    leftEye.position.set(-0.12, 1.6, 0.39);
    headGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, glowMaterial);
    rightEye.position.set(0.12, 1.6, 0.39);
    headGroup.add(rightEye);
    
    // Head antennas
    for (let i = 0; i < 2; i++) {
      const antennaGeometry = new THREE.CylinderGeometry(0.015, 0.02, 0.25, 8);
      const antenna = new THREE.Mesh(antennaGeometry, darkMetalMaterial);
      antenna.position.set(i === 0 ? -0.25 : 0.25, 1.85, -0.1);
      antenna.rotation.x = -Math.PI / 8;
      headGroup.add(antenna);
      
      // Antenna tip
      const tipGeometry = new THREE.SphereGeometry(0.025, 8, 8);
      const tip = new THREE.Mesh(tipGeometry, glowMaterial);
      tip.position.set(i === 0 ? -0.25 : 0.25, 1.97, -0.05);
      headGroup.add(tip);
    }
    
    // Neck joint - realistic articulation
    const neckGeometry = new THREE.CylinderGeometry(0.18, 0.2, 0.22, 16);
    const neck = new THREE.Mesh(neckGeometry, darkMetalMaterial);
    neck.position.y = 1.13;
    neck.castShadow = true;
    robotGroup.add(neck);
    
    // Neck tech details
    const neckRingGeometry = new THREE.TorusGeometry(0.2, 0.015, 8, 24);
    for (let i = 0; i < 2; i++) {
      const ring = new THREE.Mesh(neckRingGeometry, accentMetalMaterial);
      ring.position.y = 1.08 + (i * 0.1);
      ring.rotation.x = Math.PI / 2;
      robotGroup.add(ring);
    }
    
    
    // TORSO - Athletic humanoid build
    const torsoGroup = new THREE.Group();
    robotGroup.add(torsoGroup);
    
    // Upper chest - broader shoulders
    const upperChestGeometry = new THREE.BoxGeometry(0.7, 0.5, 0.35);
    const upperChest = new THREE.Mesh(upperChestGeometry, chromeWhiteMaterial);
    upperChest.position.y = 0.8;
    upperChest.castShadow = true;
    torsoGroup.add(upperChest);
    
    // Chest plates - layered armor look
    const chestPlateGeometry = new THREE.BoxGeometry(0.3, 0.4, 0.05);
    for (let i = 0; i < 2; i++) {
      const plate = new THREE.Mesh(chestPlateGeometry, darkMetalMaterial);
      plate.position.set(i === 0 ? -0.18 : 0.18, 0.8, 0.2);
      plate.castShadow = true;
      torsoGroup.add(plate);
    }
    
    // Lower torso - tapered waist
    const lowerTorsoGeometry = new THREE.BoxGeometry(0.55, 0.4, 0.3);
    const lowerTorso = new THREE.Mesh(lowerTorsoGeometry, chromeWhiteMaterial);
    lowerTorso.position.y = 0.35;
    lowerTorso.castShadow = true;
    torsoGroup.add(lowerTorso);
    
    // Arc Reactor - glowing core
    const reactorHousingGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 32);
    const reactorHousing = new THREE.Mesh(reactorHousingGeometry, darkMetalMaterial);
    reactorHousing.rotation.x = Math.PI / 2;
    reactorHousing.position.set(0, 0.8, 0.23);
    torsoGroup.add(reactorHousing);
    
    const reactorCoreGeometry = new THREE.CircleGeometry(0.12, 32);
    const reactorCore = new THREE.Mesh(reactorCoreGeometry, glowMaterial);
    reactorCore.position.set(0, 0.8, 0.27);
    torsoGroup.add(reactorCore);
    
    // Reactor glow rings
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.RingGeometry(0.04 + (i * 0.025), 0.045 + (i * 0.025), 32);
      const ring = new THREE.Mesh(ringGeometry, glowMaterial);
      ring.position.set(0, 0.8, 0.275);
      torsoGroup.add(ring);
    }
    
    // Spine details
    const spineSegmentGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12);
    for (let i = 0; i < 5; i++) {
      const segment = new THREE.Mesh(spineSegmentGeometry, accentMetalMaterial);
      segment.position.set(0, 0.35 + (i * 0.12), -0.16);
      torsoGroup.add(segment);
    }
    
    // LEGS - Lotus position with realistic joints
    // Hip joints
    const hipGeometry = new THREE.SphereGeometry(0.12, 16, 16);
    for (let side = 0; side < 2; side++) {
      const hip = new THREE.Mesh(hipGeometry, darkMetalMaterial);
      hip.position.set(side === 0 ? -0.22 : 0.22, 0.12, 0);
      hip.castShadow = true;
      robotGroup.add(hip);
    }
    
    // Left leg - lotus position (crossed)
    const leftLegGroup = new THREE.Group();
    robotGroup.add(leftLegGroup);
    
    // Upper leg (thigh) - angled outward and down
    const upperLegGeometry = new THREE.CylinderGeometry(0.13, 0.11, 0.55, 16);
    const leftUpperLeg = new THREE.Mesh(upperLegGeometry, chromeWhiteMaterial);
    leftUpperLeg.position.set(-0.35, -0.05, 0.15);
    leftUpperLeg.rotation.z = Math.PI / 2.5; // Angle out
    leftUpperLeg.rotation.x = -Math.PI / 6; // Forward tilt
    leftUpperLeg.castShadow = true;
    leftLegGroup.add(leftUpperLeg);
    
    // Knee joint
    const kneeGeometry = new THREE.SphereGeometry(0.11, 16, 16);
    const leftKnee = new THREE.Mesh(kneeGeometry, darkMetalMaterial);
    leftKnee.position.set(-0.55, -0.15, 0.25);
    leftKnee.castShadow = true;
    leftLegGroup.add(leftKnee);
    
    // Lower leg (shin) - folded back
    const lowerLegGeometry = new THREE.CylinderGeometry(0.11, 0.09, 0.6, 16);
    const leftLowerLeg = new THREE.Mesh(lowerLegGeometry, chromeWhiteMaterial);
    leftLowerLeg.position.set(-0.45, -0.25, 0.5);
    leftLowerLeg.rotation.z = -Math.PI / 3; // Folded back
    leftLowerLeg.rotation.x = Math.PI / 4;
    leftLowerLeg.castShadow = true;
    leftLegGroup.add(leftLowerLeg);
    
    // Ankle guards
    const ankleGuardGeometry = new THREE.BoxGeometry(0.14, 0.12, 0.16);
    const leftAnkle = new THREE.Mesh(ankleGuardGeometry, darkMetalMaterial);
    leftAnkle.position.set(-0.25, -0.3, 0.65);
    leftAnkle.rotation.z = -Math.PI / 3;
    leftAnkle.castShadow = true;
    leftLegGroup.add(leftAnkle);
    
    // Foot - resting on opposite thigh
    const footGeometry = new THREE.BoxGeometry(0.16, 0.08, 0.28);
    const leftFoot = new THREE.Mesh(footGeometry, darkMetalMaterial);
    leftFoot.position.set(0.1, -0.15, 0.45);
    leftFoot.rotation.y = -Math.PI / 3;
    leftFoot.castShadow = true;
    leftLegGroup.add(leftFoot);
    
    // Toe cap
    const toeGeometry = new THREE.BoxGeometry(0.16, 0.06, 0.1);
    const leftToe = new THREE.Mesh(toeGeometry, accentMetalMaterial);
    leftToe.position.set(0.15, -0.15, 0.55);
    leftToe.rotation.y = -Math.PI / 3;
    leftLegGroup.add(leftToe);
    
    // Right leg (mirror lotus position)
    const rightLegGroup = new THREE.Group();
    robotGroup.add(rightLegGroup);
    
    const rightUpperLeg = new THREE.Mesh(upperLegGeometry, chromeWhiteMaterial);
    rightUpperLeg.position.set(0.35, -0.05, 0.15);
    rightUpperLeg.rotation.z = -Math.PI / 2.5;
    rightUpperLeg.rotation.x = -Math.PI / 6;
    rightUpperLeg.castShadow = true;
    rightLegGroup.add(rightUpperLeg);
    
    const rightKnee = new THREE.Mesh(kneeGeometry, darkMetalMaterial);
    rightKnee.position.set(0.55, -0.15, 0.25);
    rightKnee.castShadow = true;
    rightLegGroup.add(rightKnee);
    
    const rightLowerLeg = new THREE.Mesh(lowerLegGeometry, chromeWhiteMaterial);
    rightLowerLeg.position.set(0.45, -0.25, 0.5);
    rightLowerLeg.rotation.z = Math.PI / 3;
    rightLowerLeg.rotation.x = Math.PI / 4;
    rightLowerLeg.castShadow = true;
    rightLegGroup.add(rightLowerLeg);
    
    const rightAnkle = new THREE.Mesh(ankleGuardGeometry, darkMetalMaterial);
    rightAnkle.position.set(0.25, -0.3, 0.65);
    rightAnkle.rotation.z = Math.PI / 3;
    rightAnkle.castShadow = true;
    rightLegGroup.add(rightAnkle);
    
    const rightFoot = new THREE.Mesh(footGeometry, darkMetalMaterial);
    rightFoot.position.set(-0.1, -0.15, 0.45);
    rightFoot.rotation.y = Math.PI / 3;
    rightFoot.castShadow = true;
    rightLegGroup.add(rightFoot);
    
    const rightToe = new THREE.Mesh(toeGeometry, accentMetalMaterial);
    rightToe.position.set(-0.15, -0.15, 0.55);
    rightToe.rotation.y = Math.PI / 3;
    rightLegGroup.add(rightToe);
    
    // ARMS - Meditation pose resting on knees
    // Shoulder assemblies
    const shoulderPadGeometry = new THREE.BoxGeometry(0.2, 0.18, 0.22);
    for (let side = 0; side < 2; side++) {
      const shoulderPad = new THREE.Mesh(shoulderPadGeometry, darkMetalMaterial);
      shoulderPad.position.set(side === 0 ? -0.45 : 0.45, 0.95, 0);
      shoulderPad.castShadow = true;
      robotGroup.add(shoulderPad);
    }
    
    // Left arm - meditation pose
    const leftArmGroup = new THREE.Group();
    robotGroup.add(leftArmGroup);
    
    // Shoulder ball joint
    const shoulderJointGeometry = new THREE.SphereGeometry(0.11, 16, 16);
    const leftShoulder = new THREE.Mesh(shoulderJointGeometry, darkMetalMaterial);
    leftShoulder.position.set(-0.5, 0.85, 0);
    leftShoulder.castShadow = true;
    leftArmGroup.add(leftShoulder);
    
    // Upper arm - angled down toward knee
    const upperArmGeometry = new THREE.CylinderGeometry(0.1, 0.09, 0.5, 16);
    const leftUpperArm = new THREE.Mesh(upperArmGeometry, chromeWhiteMaterial);
    leftUpperArm.position.set(-0.55, 0.5, 0.2);
    leftUpperArm.rotation.z = Math.PI / 4;
    leftUpperArm.rotation.x = -Math.PI / 6;
    leftUpperArm.castShadow = true;
    leftArmGroup.add(leftUpperArm);
    
    // Elbow joint
    const elbowGeometry = new THREE.SphereGeometry(0.09, 16, 16);
    const leftElbow = new THREE.Mesh(elbowGeometry, darkMetalMaterial);
    leftElbow.position.set(-0.6, 0.22, 0.35);
    leftElbow.castShadow = true;
    leftArmGroup.add(leftElbow);
    
    // Forearm - resting on knee
    const forearmGeometry = new THREE.CylinderGeometry(0.09, 0.08, 0.45, 16);
    const leftForearm = new THREE.Mesh(forearmGeometry, chromeWhiteMaterial);
    leftForearm.position.set(-0.58, 0.0, 0.5);
    leftForearm.rotation.z = Math.PI / 8;
    leftForearm.rotation.x = -Math.PI / 8;
    leftForearm.castShadow = true;
    leftArmGroup.add(leftForearm);
    
    // Wrist guard
    const wristGeometry = new THREE.BoxGeometry(0.11, 0.08, 0.11);
    const leftWrist = new THREE.Mesh(wristGeometry, darkMetalMaterial);
    leftWrist.position.set(-0.55, -0.2, 0.58);
    leftWrist.rotation.x = Math.PI / 2;
    leftWrist.castShadow = true;
    leftArmGroup.add(leftWrist);
    
    // Hand - mudra position (thumb and index touching)
    const palmGeometry = new THREE.BoxGeometry(0.12, 0.16, 0.08);
    const leftPalm = new THREE.Mesh(palmGeometry, chromeWhiteMaterial);
    leftPalm.position.set(-0.52, -0.25, 0.65);
    leftPalm.rotation.x = Math.PI / 2.5;
    leftPalm.castShadow = true;
    leftArmGroup.add(leftPalm);
    
    // Fingers - mudra gesture
    const fingerGeometry = new THREE.BoxGeometry(0.025, 0.08, 0.025);
    for (let f = 0; f < 4; f++) {
      const finger = new THREE.Mesh(fingerGeometry, darkMetalMaterial);
      finger.position.set(-0.55 + (f * 0.03), -0.28, 0.72);
      finger.rotation.x = Math.PI / 3;
      leftArmGroup.add(finger);
    }
    
    // Thumb
    const thumbGeometry = new THREE.BoxGeometry(0.03, 0.06, 0.025);
    const leftThumb = new THREE.Mesh(thumbGeometry, darkMetalMaterial);
    leftThumb.position.set(-0.58, -0.22, 0.68);
    leftThumb.rotation.z = Math.PI / 4;
    leftThumb.rotation.x = Math.PI / 3;
    leftArmGroup.add(leftThumb);
    
    // Right arm (mirror meditation pose)
    const rightArmGroup = new THREE.Group();
    robotGroup.add(rightArmGroup);
    
    const rightShoulder = new THREE.Mesh(shoulderJointGeometry, darkMetalMaterial);
    rightShoulder.position.set(0.5, 0.85, 0);
    rightShoulder.castShadow = true;
    rightArmGroup.add(rightShoulder);
    
    const rightUpperArm = new THREE.Mesh(upperArmGeometry, chromeWhiteMaterial);
    rightUpperArm.position.set(0.55, 0.5, 0.2);
    rightUpperArm.rotation.z = -Math.PI / 4;
    rightUpperArm.rotation.x = -Math.PI / 6;
    rightUpperArm.castShadow = true;
    rightArmGroup.add(rightUpperArm);
    
    const rightElbow = new THREE.Mesh(elbowGeometry, darkMetalMaterial);
    rightElbow.position.set(0.6, 0.22, 0.35);
    rightElbow.castShadow = true;
    rightArmGroup.add(rightElbow);
    
    const rightForearm = new THREE.Mesh(forearmGeometry, chromeWhiteMaterial);
    rightForearm.position.set(0.58, 0.0, 0.5);
    rightForearm.rotation.z = -Math.PI / 8;
    rightForearm.rotation.x = -Math.PI / 8;
    rightForearm.castShadow = true;
    rightArmGroup.add(rightForearm);
    
    const rightWrist = new THREE.Mesh(wristGeometry, darkMetalMaterial);
    rightWrist.position.set(0.55, -0.2, 0.58);
    rightWrist.rotation.x = Math.PI / 2;
    rightWrist.castShadow = true;
    rightArmGroup.add(rightWrist);
    
    const rightPalm = new THREE.Mesh(palmGeometry, chromeWhiteMaterial);
    rightPalm.position.set(0.52, -0.25, 0.65);
    rightPalm.rotation.x = Math.PI / 2.5;
    rightPalm.castShadow = true;
    rightArmGroup.add(rightPalm);
    
    for (let f = 0; f < 4; f++) {
      const finger = new THREE.Mesh(fingerGeometry, darkMetalMaterial);
      finger.position.set(0.49 + (f * 0.03), -0.28, 0.72);
      finger.rotation.x = Math.PI / 3;
      rightArmGroup.add(finger);
    }
    
    const rightThumb = new THREE.Mesh(thumbGeometry, darkMetalMaterial);
    rightThumb.position.set(0.58, -0.22, 0.68);
    rightThumb.rotation.z = -Math.PI / 4;
    rightThumb.rotation.x = Math.PI / 3;
    rightArmGroup.add(rightThumb);
    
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
    
    // Superman wake animation variables
    let wakeUpTimer = 0;
    const wakeUpCycle = 15; // Total cycle: 5s meditation + 4s rise + 3s transform + 3s return
    let isAwake = false;
    
    // Store original positions for puzzle reformation
    const bodyPartOffsets = [];
    
    // Animation loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;
      wakeUpTimer = time % wakeUpCycle;
      
      // Multi-phase animation cycle
      if (robotGroup) {
        // Phase 1: Meditation (0-5s)
        if (wakeUpTimer < 5) {
          isAwake = false;
          
          // Subtle breathing - chest rises, shoulders move
          const breathCycle = Math.sin(time * 0.6) * 0.5 + 0.5; // 0 to 1
          const breathIntensity = breathCycle * 0.03;
          
          robotGroup.position.y = Math.sin(time * 0.6) * 0.05; // Slower, more natural
          robotGroup.rotation.y = Math.sin(time * 0.2) * 0.03; // Micro-movements
          robotGroup.rotation.x = Math.sin(time * 0.3) * 0.01;
          
          // Chest breathing expansion
          const breathScale = 1 + breathIntensity;
          robotGroup.scale.set(1, breathScale, 1);
          
          // Arms rest naturally on knees with micro-adjustments
          if (leftArmGroup) {
            leftArmGroup.rotation.x = Math.sin(time * 0.4) * 0.02;
            leftArmGroup.rotation.z = 0;
            leftArmGroup.position.x = 0;
          }
          if (rightArmGroup) {
            rightArmGroup.rotation.x = Math.sin(time * 0.4 + Math.PI) * 0.02;
            rightArmGroup.rotation.z = 0;
            rightArmGroup.position.x = 0;
          }
          
          // Legs stay in lotus but with subtle weight shifts
          if (leftLegGroup) {
            leftLegGroup.rotation.x = 0;
            leftLegGroup.position.x = 0;
            leftLegGroup.position.z = 0;
          }
          if (rightLegGroup) {
            rightLegGroup.rotation.x = 0;
            rightLegGroup.position.x = 0;
            rightLegGroup.position.z = 0;
          }
          
          // Head subtle nod (meditation focus)
          if (headGroup) {
            headGroup.rotation.x = Math.sin(time * 0.25) * 0.04;
            headGroup.position.y = 0;
          }
          
          // Reset glow
          if (robotGlow) robotGlow.intensity = 1.5;
          
        // Phase 2: Superman Rise (5-9s)
        } else if (wakeUpTimer < 9) {
          isAwake = true;
          const riseProgress = (wakeUpTimer - 5) / 4; // 0 to 1 over 4 seconds
          
          // Multi-stage rise with realistic body mechanics
          let easedProgress, anticipation, liftoff, flight;
          
          if (riseProgress < 0.15) {
            // Stage 1: Anticipation - crouch/prepare (0-0.6s)
            anticipation = riseProgress / 0.15;
            easedProgress = 0;
            robotGroup.position.y = -anticipation * 0.15; // Slight crouch
            robotGroup.scale.set(1, 1 - anticipation * 0.05, 1); // Compress
            
            // Head looks up
            if (headGroup) {
              headGroup.rotation.x = -anticipation * 0.3;
            }
            
            // Arms prepare to launch
            if (leftArmGroup) leftArmGroup.rotation.x = anticipation * 0.1;
            if (rightArmGroup) rightArmGroup.rotation.x = anticipation * 0.1;
            
          } else if (riseProgress < 0.35) {
            // Stage 2: Liftoff - explosive start (0.6-1.4s)
            liftoff = (riseProgress - 0.15) / 0.2;
            const easeOut = (t) => 1 - Math.pow(1 - t, 3);
            easedProgress = easeOut(liftoff) * 0.3;
            
            robotGroup.position.y = easedProgress * 4.5;
            robotGroup.rotation.x = -easedProgress * (Math.PI / 8);
            
            // Body extends rapidly
            robotGroup.scale.set(1, 1 + liftoff * 0.1, 1);
            
            // Arms shoot forward
            if (leftArmGroup) {
              leftArmGroup.rotation.x = -liftoff * (Math.PI / 2.5);
              leftArmGroup.rotation.z = -liftoff * 0.1; // Slight outward
            }
            if (rightArmGroup) {
              rightArmGroup.rotation.x = -liftoff * (Math.PI / 2.5);
              rightArmGroup.rotation.z = liftoff * 0.1;
            }
            
            // Legs extend and straighten
            if (leftLegGroup) {
              leftLegGroup.rotation.x = -liftoff * (Math.PI / 4);
              leftLegGroup.rotation.z = liftoff * 0.05;
            }
            if (rightLegGroup) {
              rightLegGroup.rotation.x = -liftoff * (Math.PI / 4);
              rightLegGroup.rotation.z = -liftoff * 0.05;
            }
            
            // Head tilts up
            if (headGroup) {
              headGroup.rotation.x = -liftoff * 0.15;
            }
            
          } else {
            // Stage 3: Flight - smooth glide (1.4-4s)
            flight = (riseProgress - 0.35) / 0.65;
            const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            easedProgress = 0.3 + easeInOut(flight) * 0.7;
            
            robotGroup.position.y = easedProgress * 4.5;
            robotGroup.rotation.x = -easedProgress * (Math.PI / 10);
            robotGroup.rotation.y = Math.sin(time * 0.8) * 0.06; // Banking motion
            robotGroup.rotation.z = Math.sin(time * 1.2) * 0.03; // Slight roll
            
            // Streamlined body
            robotGroup.scale.set(1, 1.05, 1);
            
            // Arms fully extended Superman pose with slight wave
            if (leftArmGroup) {
              leftArmGroup.rotation.x = -Math.PI / 2.5 - Math.sin(time * 2) * 0.05;
              leftArmGroup.rotation.z = -0.1;
            }
            if (rightArmGroup) {
              rightArmGroup.rotation.x = -Math.PI / 2.5 + Math.sin(time * 2) * 0.05;
              rightArmGroup.rotation.z = 0.1;
            }
            
            // Legs together, slightly bent for aerodynamics
            if (leftLegGroup) {
              leftLegGroup.rotation.x = -Math.PI / 5;
              leftLegGroup.rotation.z = 0.02;
            }
            if (rightLegGroup) {
              rightLegGroup.rotation.x = -Math.PI / 5;
              rightLegGroup.rotation.z = -0.02;
            }
            
            // Head forward and alert
            if (headGroup) {
              headGroup.rotation.x = -0.1 + Math.sin(time * 1.5) * 0.03;
            }
          }
          
          // Energy surge with flight
          if (robotGlow) robotGlow.intensity = 1.5 + easedProgress * 3;
          
        // Phase 3: Puzzle Disassemble & Transform (9-12s)
        } else if (wakeUpTimer < 12) {
          const transformProgress = (wakeUpTimer - 9) / 3; // 0 to 1 over 3 seconds
          
          // Hold high position with hovering motion
          robotGroup.position.y = 4.5 + Math.sin(time * 2) * 0.15;
          
          // Realistic transformation sequence
          let disassemblePhase, reformPhase;
          
          if (transformProgress < 0.4) {
            // Disassemble: 0-1.2s
            disassemblePhase = transformProgress / 0.4;
            const easeOut = (t) => 1 - Math.pow(1 - t, 3);
            const disperseAmount = easeOut(disassemblePhase);
            
            // Body rotation slows to stop
            robotGroup.rotation.y = time * (2 - disassemblePhase * 1.5);
            robotGroup.rotation.x = Math.sin(transformProgress * Math.PI * 2) * 0.2;
            robotGroup.rotation.z = Math.sin(transformProgress * Math.PI * 3) * 0.15;
            
            // Arms detach and spin out
            if (leftArmGroup) {
              leftArmGroup.position.x = -disperseAmount * 1.8;
              leftArmGroup.position.y = disperseAmount * 0.3;
              leftArmGroup.rotation.x = -Math.PI / 2.5 + disperseAmount * Math.PI;
              leftArmGroup.rotation.z = disperseAmount * (Math.PI / 2);
              leftArmGroup.rotation.y = disperseAmount * Math.PI * 2;
            }
            if (rightArmGroup) {
              rightArmGroup.position.x = disperseAmount * 1.8;
              rightArmGroup.position.y = disperseAmount * 0.3;
              rightArmGroup.rotation.x = -Math.PI / 2.5 - disperseAmount * Math.PI;
              rightArmGroup.rotation.z = -disperseAmount * (Math.PI / 2);
              rightArmGroup.rotation.y = -disperseAmount * Math.PI * 2;
            }
            
            // Legs separate downward
            if (leftLegGroup) {
              leftLegGroup.position.x = -disperseAmount * 1.2;
              leftLegGroup.position.y = -disperseAmount * 0.5;
              leftLegGroup.position.z = disperseAmount * 0.6;
              leftLegGroup.rotation.x = -Math.PI / 5 + disperseAmount * Math.PI / 3;
              leftLegGroup.rotation.z = disperseAmount * 0.4;
            }
            if (rightLegGroup) {
              rightLegGroup.position.x = disperseAmount * 1.2;
              rightLegGroup.position.y = -disperseAmount * 0.5;
              rightLegGroup.position.z = disperseAmount * 0.6;
              rightLegGroup.rotation.x = -Math.PI / 5 + disperseAmount * Math.PI / 3;
              rightLegGroup.rotation.z = -disperseAmount * 0.4;
            }
            
            // Head floats up and tilts
            if (headGroup) {
              headGroup.position.y = disperseAmount * 0.8;
              headGroup.rotation.x = disperseAmount * 0.3;
              headGroup.rotation.y = Math.sin(time * 3) * disperseAmount * 0.5;
            }
            
            // Scale fluctuation
            const fluctuation = 1 + Math.sin(transformProgress * Math.PI * 8) * 0.1 * disassemblePhase;
            robotGroup.scale.set(fluctuation, fluctuation, fluctuation);
            
          } else {
            // Reform: 1.2-3s
            reformPhase = (transformProgress - 0.4) / 0.6;
            const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const snapAmount = 1 - easeInOut(reformPhase);
            
            // Magnetic pull rotation
            robotGroup.rotation.y = time * 2 + reformPhase * Math.PI * 2;
            robotGroup.rotation.x = Math.sin(transformProgress * Math.PI * 2) * 0.2 * snapAmount;
            robotGroup.rotation.z = Math.sin(transformProgress * Math.PI * 3) * 0.15 * snapAmount;
            
            // Arms snap back with precision
            if (leftArmGroup) {
              leftArmGroup.position.x = -snapAmount * 1.8;
              leftArmGroup.position.y = snapAmount * 0.3;
              leftArmGroup.rotation.x = -Math.PI / 2.5 + snapAmount * Math.PI;
              leftArmGroup.rotation.z = snapAmount * (Math.PI / 2);
              leftArmGroup.rotation.y = snapAmount * Math.PI * 2;
            }
            if (rightArmGroup) {
              rightArmGroup.position.x = snapAmount * 1.8;
              rightArmGroup.position.y = snapAmount * 0.3;
              rightArmGroup.rotation.x = -Math.PI / 2.5 - snapAmount * Math.PI;
              rightArmGroup.rotation.z = -snapAmount * (Math.PI / 2);
              rightArmGroup.rotation.y = -snapAmount * Math.PI * 2;
            }
            
            // Legs reunite
            if (leftLegGroup) {
              leftLegGroup.position.x = -snapAmount * 1.2;
              leftLegGroup.position.y = -snapAmount * 0.5;
              leftLegGroup.position.z = snapAmount * 0.6;
              leftLegGroup.rotation.x = -Math.PI / 5 + snapAmount * Math.PI / 3;
              leftLegGroup.rotation.z = snapAmount * 0.4;
            }
            if (rightLegGroup) {
              rightLegGroup.position.x = snapAmount * 1.2;
              rightLegGroup.position.y = -snapAmount * 0.5;
              rightLegGroup.position.z = snapAmount * 0.6;
              rightLegGroup.rotation.x = -Math.PI / 5 + snapAmount * Math.PI / 3;
              rightLegGroup.rotation.z = -snapAmount * 0.4;
            }
            
            // Head locks in
            if (headGroup) {
              headGroup.position.y = snapAmount * 0.8;
              headGroup.rotation.x = snapAmount * 0.3;
              headGroup.rotation.y = Math.sin(time * 3) * snapAmount * 0.5;
            }
            
            // Stabilizing scale
            const stabilize = 1 + (1 - reformPhase) * 0.08;
            robotGroup.scale.set(stabilize, stabilize, stabilize);
          }
          
          // Intense glow during transformation with electromagnetic pulse
          if (robotGlow) {
            const pulseFreq = transformProgress < 0.4 ? 6 : 4;
            robotGlow.intensity = 3.5 + Math.sin(transformProgress * Math.PI * pulseFreq) * 2.5;
          }
          
        // Phase 4: Return to Lotus (12-15s)
        } else {
          const returnProgress = (wakeUpTimer - 12) / 3; // 0 to 1 over 3 seconds
          
          // Realistic descent with body control
          let descentPhase, landingPhase;
          
          if (returnProgress < 0.7) {
            // Controlled descent (0-2.1s)
            descentPhase = returnProgress / 0.7;
            const easeIn = (t) => t * t;
            const easedDescend = easeIn(descentPhase);
            
            // Slow vertical descent
            robotGroup.position.y = 4.5 * (1 - easedDescend);
            
            // Body tilts back upright
            robotGroup.rotation.x = -Math.PI / 10 * (1 - easedDescend);
            robotGroup.rotation.y = Math.sin(time * 0.6) * 0.08 * (1 - descentPhase);
            robotGroup.rotation.z = Math.sin(time * 0.8) * 0.04 * (1 - descentPhase);
            
            // Arms fold back gradually
            if (leftArmGroup) {
              leftArmGroup.position.x = 0;
              leftArmGroup.position.y = 0;
              leftArmGroup.rotation.x = -Math.PI / 2.5 * (1 - descentPhase);
              leftArmGroup.rotation.z = -0.1 * (1 - descentPhase);
              leftArmGroup.rotation.y = 0;
            }
            if (rightArmGroup) {
              rightArmGroup.position.x = 0;
              rightArmGroup.position.y = 0;
              rightArmGroup.rotation.x = -Math.PI / 2.5 * (1 - descentPhase);
              rightArmGroup.rotation.z = 0.1 * (1 - descentPhase);
              rightArmGroup.rotation.y = 0;
            }
            
            // Legs begin to fold into lotus
            if (leftLegGroup) {
              leftLegGroup.position.x = 0;
              leftLegGroup.position.y = 0;
              leftLegGroup.position.z = 0;
              leftLegGroup.rotation.x = -Math.PI / 5 * (1 - descentPhase);
              leftLegGroup.rotation.z = 0.02 * (1 - descentPhase);
            }
            if (rightLegGroup) {
              rightLegGroup.position.x = 0;
              rightLegGroup.position.y = 0;
              rightLegGroup.position.z = 0;
              rightLegGroup.rotation.x = -Math.PI / 5 * (1 - descentPhase);
              rightLegGroup.rotation.z = -0.02 * (1 - descentPhase);
            }
            
            // Head returns to neutral
            if (headGroup) {
              headGroup.position.y = 0;
              headGroup.rotation.x = -0.1 * (1 - descentPhase);
              headGroup.rotation.y = 0;
            }
            
            // Body scale normalizes
            const scaleReturn = 1.05 - descentPhase * 0.05;
            robotGroup.scale.set(1, scaleReturn, 1);
            
          } else {
            // Landing stabilization (2.1-3s)
            landingPhase = (returnProgress - 0.7) / 0.3;
            const easeOut = (t) => 1 - Math.pow(1 - t, 3);
            const easedLanding = easeOut(landingPhase);
            
            // Touch down with slight compression
            robotGroup.position.y = -Math.sin(landingPhase * Math.PI) * 0.08;
            
            // Final rotation settle
            robotGroup.rotation.x = Math.sin(landingPhase * Math.PI) * 0.02;
            robotGroup.rotation.y = Math.sin(time * 0.2) * 0.03;
            robotGroup.rotation.z = 0;
            
            // Arms settle into mudra position
            if (leftArmGroup) {
              leftArmGroup.rotation.x = Math.sin(landingPhase * Math.PI) * 0.05;
            }
            if (rightArmGroup) {
              rightArmGroup.rotation.x = Math.sin(landingPhase * Math.PI) * 0.05;
            }
            
            // Legs lock into lotus
            if (leftLegGroup) {
              leftLegGroup.rotation.x = -Math.sin(landingPhase * Math.PI) * 0.03;
            }
            if (rightLegGroup) {
              rightLegGroup.rotation.x = -Math.sin(landingPhase * Math.PI) * 0.03;
            }
            
            // Head slight bow
            if (headGroup) {
              headGroup.rotation.x = landingPhase * 0.08;
            }
            
            // Compression then release
            const landingScale = 1 - Math.sin(landingPhase * Math.PI) * 0.03;
            robotGroup.scale.set(1, landingScale, 1);
          }
          
          // Glow fades to meditation level
          if (robotGlow) {
            const glowFade = 4.5 - returnProgress * 3;
            robotGlow.intensity = Math.max(1.5, glowFade);
          }
        }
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
    <div className="cosmic-robot-container">
      {loading && (
        <div className="loading-screen">
          <div className="loading-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
          </div>
          <div className="loading-text">Initializing Neural Matrix...</div>
        </div>
      )}
      <div ref={mountRef} className="canvas-container" />
      
      {/* Elite overlay UI */}
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
            Next-Gen AI
          </span>
          <h1 className="hero-title">
            Cosmic Intelligence
            <span className="title-gradient">Architect</span>
          </h1>
          <p className="hero-description">
            Experience the convergence of quantum computing and neural architecture. 
            A masterpiece of digital engineering floating in the cosmic void.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">∞</span>
              <span className="stat-label">Processing Power</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">99.9%</span>
              <span className="stat-label">Neural Accuracy</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Quantum Sync</span>
            </div>
          </div>
          <div className="hero-actions">
            <button className="btn-elite btn-primary">
              <span>Explore Architecture</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
            <button className="btn-elite btn-secondary">
              <span>View Documentation</span>
            </button>
          </div>
        </div>
        
        {/* Technical specs sidebar */}
        <div className="tech-specs">
          <div className="spec-header">System Specifications</div>
          <div className="spec-item">
            <div className="spec-label">Core Architecture</div>
            <div className="spec-value">Quantum Neural Net</div>
          </div>
          <div className="spec-item">
            <div className="spec-label">Processing Units</div>
            <div className="spec-value">10^15 Synapses</div>
          </div>
          <div className="spec-item">
            <div className="spec-label">Memory Matrix</div>
            <div className="spec-value">Infinite Recursive</div>
          </div>
          <div className="spec-item">
            <div className="spec-label">Power Source</div>
            <div className="spec-value">Cosmic Energy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CosmicRobotHeroSection;