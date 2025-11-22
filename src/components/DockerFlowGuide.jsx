import React, { useMemo, useState, useCallback, useEffect } from 'react';
import './DockerFlowGuide.css';

const translations = {
  en: {
    title: 'Interactive Docker Flow Guide',
    eyebrow: 'Step-by-Step Docker Tutorial',
    subtitle: 'Follow the tutorial steps or hover over nodes to explore the Docker workflow interactively with audio cues.',
    debug: 'Engine: SVG',
    nodes: {
      dockerfile: { title: 'Dockerfile', description: 'Define your application environment and dependencies.', highlights: ['Choose base image', 'Copy source code', 'Set commands and ports'] },
      build: { title: 'Build Image', description: 'Create a Docker image from your Dockerfile.', highlights: ['Run docker build', 'Tag your image', 'Optimize layers'] },
      image: { title: 'Local Image', description: 'Store and manage built images locally.', highlights: ['List images with docker images', 'Remove unused images', 'Inspect image details'] },
      run: { title: 'Run Container', description: 'Start containers from your images for testing.', highlights: ['Run with docker run', 'Map ports', 'Mount volumes'] },
      push: { title: 'Push to Registry', description: 'Upload images to a remote registry for sharing.', highlights: ['Tag for registry', 'Login to registry', 'Push with docker push'] },
      deploy: { title: 'Deploy', description: 'Run containers in production environments.', highlights: ['Use orchestration tools', 'Scale containers', 'Monitor and update'] },
    },
    connections: {
      'dockerfile-build': 'docker build',
      'build-image': 'image created',
      'image-run': 'docker run',
      'image-push': 'docker push',
      'push-deploy': 'deploy',
      'run-deploy': 'production',
    },
    tutorial: {
      intro: { title: 'Welcome to Docker Flow', description: 'This interactive guide walks you through the Docker workflow step by step.', nodeId: null, instruction: 'Click Next to start.' },
      dockerfile: { title: 'Step 1: Create Dockerfile', description: 'Write a Dockerfile to define your app environment.', nodeId: 'dockerfile', instruction: 'Create a file named Dockerfile.' },
      build: { title: 'Step 2: Build Image', description: 'Build a Docker image from your Dockerfile.', nodeId: 'build', instruction: 'Run `docker build -t myapp .`.' },
      image: { title: 'Step 3: Manage Images', description: 'View and manage your built images.', nodeId: 'image', instruction: 'List images with `docker images`.' },
      run: { title: 'Step 4: Run Containers', description: 'Start containers for testing.', nodeId: 'run', instruction: 'Run `docker run -p 3000:3000 myapp`.' },
      push: { title: 'Step 5: Push to Registry', description: 'Share images via a registry.', nodeId: 'push', instruction: 'Push with `docker push myregistry/myapp`.' },
      deploy: { title: 'Step 6: Deploy', description: 'Deploy containers to production.', nodeId: 'deploy', instruction: 'Use `docker-compose up -d`.' },
      end: { title: 'Tutorial Complete', description: 'You now understand the Docker flow!', nodeId: null, instruction: 'Explore more Docker commands.' },
    },
    legend: {
      title: 'Legend',
      items: [
        { label: 'Dockerfile → Build: Create images' },
        { label: 'Build → Image: Store locally' },
        { label: 'Image → Run: Test containers' },
        { label: 'Image → Push: Share images' },
      ],
    },
    shortcuts: {
      title: 'Helpful Commands',
      items: [
        { code: 'docker ps', desc: 'List running containers.' },
        { code: 'docker logs container', desc: 'View container logs.' },
        { code: 'docker-compose', desc: 'Manage multi-container apps.' },
      ],
    },
    useCase: {
      title: 'Practical Use Case',
      content: [
        '**Deploying a Node.js API:** Create a Dockerfile with `FROM node:14`, `COPY . /app`, `RUN npm install`, `EXPOSE 3000`. Build with `docker build -t myapi .`. Run locally via `docker run -p 3000:3000 myapi`. Tag and push to Docker Hub: `docker tag myapi username/myapi`, `docker push username/myapi`. Deploy to production server.',
        '**Tips:** Use multi-stage builds to reduce image size. Avoid storing secrets in images. Test containers locally before pushing.',
        '**Insight:** Docker ensures consistent environments across development, testing, and production, simplifying deployment and scaling.',
      ],
    },
  },
  fr: {
    title: 'Guide Interactif du Flux Docker',
    eyebrow: 'Tutoriel Docker Étape par Étape',
    subtitle: 'Suivez les étapes du tutoriel ou survolez les nœuds pour explorer le workflow Docker de manière interactive avec des indices audio.',
    debug: 'Moteur: SVG',
    nodes: {
      dockerfile: { title: 'Dockerfile', description: 'Définissez l\'environnement et les dépendances de votre application.', highlights: ['Choisissez l\'image de base', 'Copiez le code source', 'Définissez les commandes et ports'] },
      build: { title: 'Construire l\'Image', description: 'Créez une image Docker à partir de votre Dockerfile.', highlights: ['Exécutez docker build', 'Taggez votre image', 'Optimisez les couches'] },
      image: { title: 'Image Locale', description: 'Stockez et gérez les images construites localement.', highlights: ['Listez les images avec docker images', 'Supprimez les images inutilisées', 'Inspectez les détails des images'] },
      run: { title: 'Exécuter le Conteneur', description: 'Démarrez des conteneurs à partir de vos images pour les tests.', highlights: ['Exécutez avec docker run', 'Mappez les ports', 'Montez les volumes'] },
      push: { title: 'Pousser vers le Registre', description: 'Téléchargez les images vers un registre distant pour le partage.', highlights: ['Taggez pour le registre', 'Connectez-vous au registre', 'Poussez avec docker push'] },
      deploy: { title: 'Déployer', description: 'Exécutez des conteneurs dans des environnements de production.', highlights: ['Utilisez des outils d\'orchestration', 'Mettez à l\'échelle les conteneurs', 'Surveillez et mettez à jour'] },
    },
    connections: {
      'dockerfile-build': 'docker build',
      'build-image': 'image créée',
      'image-run': 'docker run',
      'image-push': 'docker push',
      'push-deploy': 'déployer',
      'run-deploy': 'production',
    },
    tutorial: {
      intro: { title: 'Bienvenue dans le Flux Docker', description: 'Ce guide interactif vous guide à travers le workflow Docker étape par étape.', nodeId: null, instruction: 'Cliquez sur Suivant pour commencer.' },
      dockerfile: { title: 'Étape 1: Créer un Dockerfile', description: 'Écrivez un Dockerfile pour définir l\'environnement de votre app.', nodeId: 'dockerfile', instruction: 'Créez un fichier nommé Dockerfile.' },
      build: { title: 'Étape 2: Construire l\'Image', description: 'Construisez une image Docker à partir de votre Dockerfile.', nodeId: 'build', instruction: 'Exécutez `docker build -t myapp .`.' },
      image: { title: 'Étape 3: Gérer les Images', description: 'Affichez et gérez vos images construites.', nodeId: 'image', instruction: 'Listez les images avec `docker images`.' },
      run: { title: 'Étape 4: Exécuter les Conteneurs', description: 'Démarrez des conteneurs pour les tests.', nodeId: 'run', instruction: 'Exécutez `docker run -p 3000:3000 myapp`.' },
      push: { title: 'Étape 5: Pousser vers le Registre', description: 'Partagez les images via un registre.', nodeId: 'push', instruction: 'Poussez avec `docker push myregistry/myapp`.' },
      deploy: { title: 'Étape 6: Déployer', description: 'Déployez les conteneurs en production.', nodeId: 'deploy', instruction: 'Utilisez `docker-compose up -d`.' },
      end: { title: 'Tutoriel Terminé', description: 'Vous comprenez maintenant le flux Docker!', nodeId: null, instruction: 'Explorez plus de commandes Docker.' },
    },
    legend: {
      title: 'Légende',
      items: [
        { label: 'Dockerfile → Construire: Créer des images' },
        { label: 'Construire → Image: Stocker localement' },
        { label: 'Image → Exécuter: Tester les conteneurs' },
        { label: 'Image → Pousser: Partager les images' },
      ],
    },
    shortcuts: {
      title: 'Commandes Utiles',
      items: [
        { code: 'docker ps', desc: 'Listez les conteneurs en cours d\'exécution.' },
        { code: 'docker logs container', desc: 'Affichez les logs du conteneur.' },
        { code: 'docker-compose', desc: 'Gérez les apps multi-conteneurs.' },
      ],
    },
    useCase: {
      title: 'Cas d\'Usage Pratique',
      content: [
        '**Déployer une API Node.js:** Créez un Dockerfile avec `FROM node:14`, `COPY . /app`, `RUN npm install`, `EXPOSE 3000`. Construisez avec `docker build -t myapi .`. Exécutez localement via `docker run -p 3000:3000 myapi`. Taggez et poussez vers Docker Hub: `docker tag myapi username/myapi`, `docker push username/myapi`. Déployez vers le serveur de production.',
        '**Conseils:** Utilisez des constructions multi-étapes pour réduire la taille des images. Évitez de stocker des secrets dans les images. Testez les conteneurs localement avant de pousser.',
        '**Perspicacité:** Docker assure des environnements cohérents à travers le développement, les tests et la production, simplifiant le déploiement et la mise à l\'échelle.',
      ],
    },
  },
};

function useHoverTone() {
  const cache = React.useRef({ context: null, lastPlayedAt: 0 });

  const trigger = useCallback((frequency = 440) => {
    const now = performance.now();
    if (now - cache.current.lastPlayedAt < 180) {
      return;
    }
    cache.current.lastPlayedAt = now;

    if (!cache.current.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return;
      }
      cache.current.context = new AudioContextClass();
    }

    const ctx = cache.current.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  }, []);

  return trigger;
}

export default function DockerFlowGuide() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nodes = useMemo(
    () => [
      {
        id: 'dockerfile',
        title: t.nodes.dockerfile.title,
        description: t.nodes.dockerfile.description,
        highlights: t.nodes.dockerfile.highlights,
        position: [-6.4, 2.8, 0],
        color: '#38bdf8',
        activeColor: '#0ea5e9',
        iconGlyph: 'DF',
        radius: 1.4,
        primaryCommand: 'FROM node:14',
        tone: 320,
      },
      {
        id: 'build',
        title: t.nodes.build.title,
        description: t.nodes.build.description,
        highlights: t.nodes.build.highlights,
        position: [-2, 2.8, 0],
        color: '#f59e0b',
        activeColor: '#fbbf24',
        iconGlyph: 'BLD',
        radius: 1.25,
        primaryCommand: 'docker build -t myapp .',
        tone: 420,
      },
      {
        id: 'image',
        title: t.nodes.image.title,
        description: t.nodes.image.description,
        highlights: t.nodes.image.highlights,
        position: [2.4, 2.8, 0],
        color: '#a855f7',
        activeColor: '#c084fc',
        iconGlyph: 'IMG',
        radius: 1.3,
        primaryCommand: 'docker images',
        tone: 500,
      },
      {
        id: 'run',
        title: t.nodes.run.title,
        description: t.nodes.run.description,
        highlights: t.nodes.run.highlights,
        position: [6.8, 2.8, 0],
        color: '#22d3ee',
        activeColor: '#67e8f9',
        iconGlyph: 'RUN',
        radius: 1.45,
        primaryCommand: 'docker run -p 3000:3000 myapp',
        tone: 610,
      },
      {
        id: 'push',
        title: t.nodes.push.title,
        description: t.nodes.push.description,
        highlights: t.nodes.push.highlights,
        position: [2.4, -2.24, 0],
        color: '#34d399',
        activeColor: '#6ee7b7',
        iconGlyph: 'PUSH',
        radius: 1.35,
        primaryCommand: 'docker push myregistry/myapp',
        tone: 560,
      },
      {
        id: 'deploy',
        title: t.nodes.deploy.title,
        description: t.nodes.deploy.description,
        highlights: t.nodes.deploy.highlights,
        position: [-2.4, -2.24, 0],
        color: '#f97316',
        activeColor: '#fb923c',
        iconGlyph: 'DEP',
        radius: 1.2,
        primaryCommand: 'docker-compose up -d',
        tone: 360,
      },
    ],
    [t]
  );

  const connections = useMemo(
    () => [
      {
        from: 'dockerfile',
        to: 'build',
        label: t.connections['dockerfile-build'],
        color: '#38bdf8',
      },
      {
        from: 'build',
        to: 'image',
        label: t.connections['build-image'],
        color: '#a855f7',
      },
      {
        from: 'image',
        to: 'run',
        label: t.connections['image-run'],
        color: '#22d3ee',
      },
      {
        from: 'image',
        to: 'push',
        label: t.connections['image-push'],
        color: '#34d399',
      },
      {
        from: 'push',
        to: 'deploy',
        label: t.connections['push-deploy'],
        color: '#f97316',
      },
      {
        from: 'run',
        to: 'deploy',
        label: t.connections['run-deploy'],
        color: '#0ea5e9',
      },
    ],
    [t]
  );

  const [activeNodeId, setActiveNodeId] = useState(nodes[0].id);
  const activeNode = nodes.find((node) => node.id === activeNodeId) ?? nodes[0];
  const playTone = useHoverTone();

  const handleHoverNode = useCallback((nodeId) => {
    if (!nodeId) {
      return;
    }
    setActiveNodeId(nodeId);
    playTone(nodes.find(n => n.id === nodeId)?.tone || 440);
  }, [playTone, nodes]);

  // Tutorial state
  const [currentStep, setCurrentStep] = useState(0);
  const tutorialSteps = useMemo(() => [
    {
      id: 'intro',
      title: t.tutorial.intro.title,
      description: t.tutorial.intro.description,
      nodeId: t.tutorial.intro.nodeId,
      instruction: t.tutorial.intro.instruction,
    },
    {
      id: 'dockerfile',
      title: t.tutorial.dockerfile.title,
      description: t.tutorial.dockerfile.description,
      nodeId: 'dockerfile',
      instruction: t.tutorial.dockerfile.instruction,
    },
    {
      id: 'build',
      title: t.tutorial.build.title,
      description: t.tutorial.build.description,
      nodeId: 'build',
      instruction: t.tutorial.build.instruction,
    },
    {
      id: 'image',
      title: t.tutorial.image.title,
      description: t.tutorial.image.description,
      nodeId: 'image',
      instruction: t.tutorial.image.instruction,
    },
    {
      id: 'run',
      title: t.tutorial.run.title,
      description: t.tutorial.run.description,
      nodeId: 'run',
      instruction: t.tutorial.run.instruction,
    },
    {
      id: 'push',
      title: t.tutorial.push.title,
      description: t.tutorial.push.description,
      nodeId: 'push',
      instruction: t.tutorial.push.instruction,
    },
    {
      id: 'deploy',
      title: t.tutorial.deploy.title,
      description: t.tutorial.deploy.description,
      nodeId: 'deploy',
      instruction: t.tutorial.deploy.instruction,
    },
    {
      id: 'end',
      title: t.tutorial.end.title,
      description: t.tutorial.end.description,
      nodeId: null,
      instruction: t.tutorial.end.instruction,
    },
  ], [t]);

  const currentTutorialStep = tutorialSteps[currentStep];
  const isTutorialMode = true;

  const nextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      if (tutorialSteps[currentStep + 1].nodeId) {
        setActiveNodeId(tutorialSteps[currentStep + 1].nodeId);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      if (tutorialSteps[currentStep - 1].nodeId) {
        setActiveNodeId(tutorialSteps[currentStep - 1].nodeId);
      }
    }
  };

  // Simple SVG renderer
  const renderSVG = useCallback(() => {
    const viewW = 680;
    const viewH = 420;
    const scale = 40;

    const toXY = (pos) => {
      const x = viewW / 2 + pos[0] * scale;
      const y = viewH / 2 - pos[1] * scale;
      return [x, y];
    };

    return (
      <div className="docker-svg">
        <svg viewBox={`0 0 ${viewW} ${viewH}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Docker flow map">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="fileGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#cbd5f5" stopOpacity="0.6" />
            </radialGradient>
          </defs>

          {/* connections */}
          {connections.map((c, i) => {
            const from = nodes.find((n) => n.id === c.from);
            const to = nodes.find((n) => n.id === c.to);
            if (!from || !to) return null;
            const [fx, fy] = toXY(from.position);
            const [tx, ty] = toXY(to.position);
            const cx = (fx + tx) / 2;
            const cy = (fy + ty) / 2 - 40;
            const path = `M ${fx} ${fy} Q ${cx} ${cy} ${tx} ${ty}`;
            const isHighlighted = isTutorialMode && currentTutorialStep.nodeId && (c.from === currentTutorialStep.nodeId || c.to === currentTutorialStep.nodeId);
            return (
              <g key={`c-${i}`} className="svg-connection">
                <path d={path} stroke={c.color} strokeWidth={isHighlighted ? 6 : 4} fill="none" strokeOpacity={isHighlighted ? 0.4 : 0.18} />
                <path d={path} stroke={c.color} strokeWidth={1.2} fill="none" strokeDasharray="6 8" strokeOpacity={0.28}>
                  <animate attributeName="stroke-dashoffset" values="0;14" dur="2s" repeatCount="indefinite" />
                </path>
                <text x={(fx + tx) / 2} y={(fy + ty) / 2 - 28} fontSize={12} fill="#cbd5f5" textAnchor="middle">{c.label}</text>
                <circle r="4" fill="url(#fileGrad)" opacity="0.8">
                  <animateMotion dur="3s" repeatCount="indefinite" path={path} />
                </circle>
              </g>
            );
          })}

          {/* nodes */}
          {nodes.map((n) => {
            const [x, y] = toXY(n.position);
            const isHighlighted = isTutorialMode && currentTutorialStep.nodeId === n.id;
            return (
              <g key={`n-${n.id}`} className="svg-node" transform={`translate(${x}, ${y})`} onMouseEnter={() => handleHoverNode(n.id)}>
                <circle r={Math.max(18, n.radius * 10)} fill={isHighlighted ? n.activeColor : n.color} opacity={0.95} filter="url(#glow)">
                  <animate attributeName="r" values={`${Math.max(18, n.radius * 10)};${Math.max(20, n.radius * 10)};${Math.max(18, n.radius * 10)}`} dur="2s" repeatCount="indefinite" />
                </circle>
                <text y={4} fontSize={12} fill="#041027" textAnchor="middle" fontWeight={700}>{n.iconGlyph}</text>
                <text y={42} fontSize={13} fill="#e6eef8" textAnchor="middle">{n.title}</text>
                <circle r="2" cx="0" cy="-20" fill="#ffffff" opacity="0.7">
                  <animate attributeName="opacity" values="0.7;1;0.7" dur="1.5s" repeatCount="indefinite" />
                </circle>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }, [nodes, connections, handleHoverNode, currentTutorialStep, isTutorialMode]);

  return (
    <div className="docker-flow-guide">
      <section className="docker-flow-viewport" aria-label="Docker workflow visualisation">
        {renderSVG()}
      </section>
      <aside className="docker-flow-overlay" aria-live="polite">
        <header className="docker-flow-header">
          <div className="docker-debug" aria-hidden="true">{t.debug}</div>
          <p className="docker-flow-eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="docker-flow-subtitle">
            {t.subtitle}
          </p>
          <button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} className="lang-toggle">
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
        </header>

        <article className="docker-flow-active-card">
          <h2>{currentTutorialStep.title}</h2>
          <p>{currentTutorialStep.description}</p>
          <div className="docker-flow-command">
            <span>Instruction</span>
            <code>{currentTutorialStep.instruction}</code>
          </div>
          <div className="tutorial-navigation">
            <button onClick={prevStep} disabled={currentStep === 0} className="btn-tutorial">Previous</button>
            <span>Step {currentStep + 1} of {tutorialSteps.length}</span>
            <button onClick={nextStep} disabled={currentStep === tutorialSteps.length - 1} className="btn-tutorial">Next</button>
          </div>
        </article>

        <section className="docker-flow-legend">
          <h3>{t.legend.title}</h3>
          <div className="legend-grid">
            {t.legend.items.map((item, i) => (
              <div key={i}>
                <span className="legend-swatch" style={{ background: ['#38bdf8', '#a855f7', '#22d3ee', '#34d399'][i] }} />
                <p><strong>{item.label.split(':')[0]}</strong><br />{item.label.split(':')[1]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="docker-flow-shortcuts">
          <h3>{t.shortcuts.title}</h3>
          <div className="alias-grid">
            {t.shortcuts.items.map((item, i) => (
              <div key={i}>
                <code>{item.code}</code>
                <span>{item.desc}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="docker-flow-use-case">
          <h3>{t.useCase.title}</h3>
          {t.useCase.content.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </section>
      </aside>
    </div>
  );
}