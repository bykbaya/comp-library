import React, { useMemo, useState, useCallback, useEffect } from 'react';
import './NpmFlowGuide.css';

const translations = {
  en: {
    title: 'Interactive npm Flow Guide',
    eyebrow: 'Step-by-Step npm Tutorial',
    subtitle: 'Follow the tutorial steps or hover over nodes to explore the npm workflow interactively with audio cues.',
    debug: 'Engine: SVG',
    nodes: {
      init: { title: 'Initialize Project', description: 'Create a new Node.js project with package.json.', highlights: ['Run npm init', 'Configure project details', 'Set up basic structure'] },
      install: { title: 'Install Packages', description: 'Add dependencies to your project.', highlights: ['npm install package', 'Save to dependencies', 'Install dev dependencies'] },
      scripts: { title: 'Define Scripts', description: 'Configure npm scripts in package.json.', highlights: ['Add start, build scripts', 'Use custom scripts', 'Run with npm run'] },
      run: { title: 'Run Scripts', description: 'Execute defined scripts for development and build.', highlights: ['npm start', 'npm run build', 'Custom script execution'] },
      publish: { title: 'Publish Package', description: 'Share your package on npm registry.', highlights: ['npm login', 'npm publish', 'Version management'] },
      update: { title: 'Update Packages', description: 'Keep dependencies up to date.', highlights: ['npm update', 'Check outdated', 'Security audits'] },
    },
    connections: {
      'init-install': 'npm install',
      'install-scripts': 'add scripts',
      'scripts-run': 'npm run',
      'run-publish': 'npm publish',
      'publish-update': 'maintain',
      'update-install': 'update deps',
    },
    tutorial: {
      intro: { title: 'Welcome to npm Flow', description: 'This interactive guide walks you through the npm workflow step by step.', nodeId: null, instruction: 'Click Next to start.' },
      init: { title: 'Step 1: Initialize Project', description: 'Start a new Node.js project.', nodeId: 'init', instruction: 'Run `npm init -y`.' },
      install: { title: 'Step 2: Install Packages', description: 'Add packages to your project.', nodeId: 'install', instruction: 'Run `npm install express`.' },
      scripts: { title: 'Step 3: Define Scripts', description: 'Set up scripts in package.json.', nodeId: 'scripts', instruction: 'Add "start": "node app.js".' },
      run: { title: 'Step 4: Run Scripts', description: 'Execute your scripts.', nodeId: 'run', instruction: 'Run `npm start`.' },
      publish: { title: 'Step 5: Publish Package', description: 'Publish to npm registry.', nodeId: 'publish', instruction: 'Run `npm publish`.' },
      update: { title: 'Step 6: Update Packages', description: 'Keep packages updated.', nodeId: 'update', instruction: 'Run `npm update`.' },
      end: { title: 'Tutorial Complete', description: 'You now understand the npm flow!', nodeId: null, instruction: 'Explore more npm commands.' },
    },
    legend: {
      title: 'Legend',
      items: [
        { label: 'Init → Install: Set up project' },
        { label: 'Install → Scripts: Configure scripts' },
        { label: 'Scripts → Run: Execute tasks' },
        { label: 'Run → Publish: Share packages' },
      ],
    },
    shortcuts: {
      title: 'Helpful Commands',
      items: [
        { code: 'npm install -g', desc: 'Install globally.' },
        { code: 'npm list', desc: 'View installed packages.' },
        { code: 'npm audit', desc: 'Check for vulnerabilities.' },
      ],
    },
    useCase: {
      title: 'Practical Use Case',
      content: [
        '**Building a React App:** Initialize with `npm init -y` to create package.json. Install React: `npm install react react-dom`. Add dev dependencies: `npm install --save-dev webpack babel`. In package.json, add scripts: `"start": "webpack serve"`, `"build": "webpack --mode production"`. Run `npm start` for development. Build with `npm run build`. Publish: `npm login`, `npm publish`.',
        '**Tips:** Use `npm audit` to fix vulnerabilities. Pin versions in package.json for reproducibility. Use `npx` for one-time commands.',
        '**Insight:** npm\'s ecosystem enables rapid development with thousands of packages, but managing dependencies carefully prevents version conflicts and security issues.',
      ],
    },
  },
  fr: {
    title: 'Guide Interactif du Flux npm',
    eyebrow: 'Tutoriel npm Étape par Étape',
    subtitle: 'Suivez les étapes du tutoriel ou survolez les nœuds pour explorer le workflow npm de manière interactive avec des indices audio.',
    debug: 'Moteur: SVG',
    nodes: {
      init: { title: 'Initialiser le Projet', description: 'Créez un nouveau projet Node.js avec package.json.', highlights: ['Exécutez npm init', 'Configurez les détails du projet', 'Mettez en place la structure de base'] },
      install: { title: 'Installer les Paquets', description: 'Ajoutez des dépendances à votre projet.', highlights: ['npm install package', 'Sauvegardez dans les dépendances', 'Installez les dépendances dev'] },
      scripts: { title: 'Définir les Scripts', description: 'Configurez les scripts npm dans package.json.', highlights: ['Ajoutez les scripts start, build', 'Utilisez des scripts personnalisés', 'Exécutez avec npm run'] },
      run: { title: 'Exécuter les Scripts', description: 'Exécutez les scripts définis pour le développement et la construction.', highlights: ['npm start', 'npm run build', 'Exécution de script personnalisé'] },
      publish: { title: 'Publier le Paquet', description: 'Partagez votre paquet sur le registre npm.', highlights: ['npm login', 'npm publish', 'Gestion des versions'] },
      update: { title: 'Mettre à Jour les Paquets', description: 'Gardez les dépendances à jour.', highlights: ['npm update', 'Vérifiez les obsolètes', 'Audits de sécurité'] },
    },
    connections: {
      'init-install': 'npm install',
      'install-scripts': 'ajouter scripts',
      'scripts-run': 'npm run',
      'run-publish': 'npm publish',
      'publish-update': 'maintenir',
      'update-install': 'mettre à jour deps',
    },
    tutorial: {
      intro: { title: 'Bienvenue dans le Flux npm', description: 'Ce guide interactif vous guide à travers le workflow npm étape par étape.', nodeId: null, instruction: 'Cliquez sur Suivant pour commencer.' },
      init: { title: 'Étape 1: Initialiser le Projet', description: 'Commencez un nouveau projet Node.js.', nodeId: 'init', instruction: 'Exécutez `npm init -y`.' },
      install: { title: 'Étape 2: Installer les Paquets', description: 'Ajoutez des paquets à votre projet.', nodeId: 'install', instruction: 'Exécutez `npm install express`.' },
      scripts: { title: 'Étape 3: Définir les Scripts', description: 'Mettez en place les scripts dans package.json.', nodeId: 'scripts', instruction: 'Ajoutez "start": "node app.js".' },
      run: { title: 'Étape 4: Exécuter les Scripts', description: 'Exécutez vos scripts.', nodeId: 'run', instruction: 'Exécutez `npm start`.' },
      publish: { title: 'Étape 5: Publier le Paquet', description: 'Publiez sur le registre npm.', nodeId: 'publish', instruction: 'Exécutez `npm publish`.' },
      update: { title: 'Étape 6: Mettre à Jour les Paquets', description: 'Gardez les paquets à jour.', nodeId: 'update', instruction: 'Exécutez `npm update`.' },
      end: { title: 'Tutoriel Terminé', description: 'Vous comprenez maintenant le flux npm!', nodeId: null, instruction: 'Explorez plus de commandes npm.' },
    },
    legend: {
      title: 'Légende',
      items: [
        { label: 'Init → Installer: Mettre en place le projet' },
        { label: 'Installer → Scripts: Configurer les scripts' },
        { label: 'Scripts → Exécuter: Exécuter les tâches' },
        { label: 'Exécuter → Publier: Partager les paquets' },
      ],
    },
    shortcuts: {
      title: 'Commandes Utiles',
      items: [
        { code: 'npm install -g', desc: 'Installer globalement.' },
        { code: 'npm list', desc: 'Voir les paquets installés.' },
        { code: 'npm audit', desc: 'Vérifier les vulnérabilités.' },
      ],
    },
    useCase: {
      title: 'Cas d\'Usage Pratique',
      content: [
        '**Construire une App React:** Initialisez avec `npm init -y` pour créer package.json. Installez React: `npm install react react-dom`. Ajoutez des dépendances dev: `npm install --save-dev webpack babel`. Dans package.json, ajoutez des scripts: `"start": "webpack serve"`, `"build": "webpack --mode production"`. Exécutez `npm start` pour le développement. Construisez avec `npm run build`. Publiez: `npm login`, `npm publish`.',
        '**Conseils:** Utilisez `npm audit` pour corriger les vulnérabilités. Épinglez les versions dans package.json pour la reproductibilité. Utilisez `npx` pour les commandes ponctuelles.',
        '**Perspicacité:** L\'écosystème de npm permet un développement rapide avec des milliers de paquets, mais gérer les dépendances soigneusement prévient les conflits de versions et les problèmes de sécurité.',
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

export default function NpmFlowGuide() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nodes = useMemo(
    () => [
      {
        id: 'init',
        title: t.nodes.init.title,
        description: t.nodes.init.description,
        highlights: t.nodes.init.highlights,
        position: [-6.4, 2.8, 0],
        color: '#38bdf8',
        activeColor: '#0ea5e9',
        iconGlyph: 'INIT',
        radius: 1.4,
        primaryCommand: 'npm init -y',
        tone: 320,
      },
      {
        id: 'install',
        title: t.nodes.install.title,
        description: t.nodes.install.description,
        highlights: t.nodes.install.highlights,
        position: [-2, 2.8, 0],
        color: '#f59e0b',
        activeColor: '#fbbf24',
        iconGlyph: 'INST',
        radius: 1.25,
        primaryCommand: 'npm install express',
        tone: 420,
      },
      {
        id: 'scripts',
        title: t.nodes.scripts.title,
        description: t.nodes.scripts.description,
        highlights: t.nodes.scripts.highlights,
        position: [2.4, 2.8, 0],
        color: '#a855f7',
        activeColor: '#c084fc',
        iconGlyph: 'SCR',
        radius: 1.3,
        primaryCommand: '"start": "node app.js"',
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
        primaryCommand: 'npm run dev',
        tone: 610,
      },
      {
        id: 'publish',
        title: t.nodes.publish.title,
        description: t.nodes.publish.description,
        highlights: t.nodes.publish.highlights,
        position: [2.4, -2.24, 0],
        color: '#34d399',
        activeColor: '#6ee7b7',
        iconGlyph: 'PUB',
        radius: 1.35,
        primaryCommand: 'npm publish',
        tone: 560,
      },
      {
        id: 'update',
        title: t.nodes.update.title,
        description: t.nodes.update.description,
        highlights: t.nodes.update.highlights,
        position: [-2.4, -2.24, 0],
        color: '#f97316',
        activeColor: '#fb923c',
        iconGlyph: 'UPD',
        radius: 1.2,
        primaryCommand: 'npm update',
        tone: 360,
      },
    ],
    [t]
  );

  const connections = useMemo(
    () => [
      {
        from: 'init',
        to: 'install',
        label: t.connections['init-install'],
        color: '#38bdf8',
      },
      {
        from: 'install',
        to: 'scripts',
        label: t.connections['install-scripts'],
        color: '#a855f7',
      },
      {
        from: 'scripts',
        to: 'run',
        label: t.connections['scripts-run'],
        color: '#22d3ee',
      },
      {
        from: 'run',
        to: 'publish',
        label: t.connections['run-publish'],
        color: '#34d399',
      },
      {
        from: 'publish',
        to: 'update',
        label: t.connections['publish-update'],
        color: '#f97316',
      },
      {
        from: 'update',
        to: 'install',
        label: t.connections['update-install'],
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
      id: 'init',
      title: t.tutorial.init.title,
      description: t.tutorial.init.description,
      nodeId: 'init',
      instruction: t.tutorial.init.instruction,
    },
    {
      id: 'install',
      title: t.tutorial.install.title,
      description: t.tutorial.install.description,
      nodeId: 'install',
      instruction: t.tutorial.install.instruction,
    },
    {
      id: 'scripts',
      title: t.tutorial.scripts.title,
      description: t.tutorial.scripts.description,
      nodeId: 'scripts',
      instruction: t.tutorial.scripts.instruction,
    },
    {
      id: 'run',
      title: t.tutorial.run.title,
      description: t.tutorial.run.description,
      nodeId: 'run',
      instruction: t.tutorial.run.instruction,
    },
    {
      id: 'publish',
      title: t.tutorial.publish.title,
      description: t.tutorial.publish.description,
      nodeId: 'publish',
      instruction: t.tutorial.publish.instruction,
    },
    {
      id: 'update',
      title: t.tutorial.update.title,
      description: t.tutorial.update.description,
      nodeId: 'update',
      instruction: t.tutorial.update.instruction,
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
      <div className="npm-svg">
        <svg viewBox={`0 0 ${viewW} ${viewH}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="npm flow map">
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
    <div className="npm-flow-guide">
      <section className="npm-flow-viewport" aria-label="npm workflow visualisation">
        {renderSVG()}
      </section>
      <aside className="npm-flow-overlay" aria-live="polite">
        <header className="npm-flow-header">
          <div className="npm-debug" aria-hidden="true">{t.debug}</div>
          <p className="npm-flow-eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="npm-flow-subtitle">
            {t.subtitle}
          </p>
          <button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} className="lang-toggle">
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
        </header>

        <article className="npm-flow-active-card">
          <h2>{currentTutorialStep.title}</h2>
          <p>{currentTutorialStep.description}</p>
          <div className="npm-flow-command">
            <span>Instruction</span>
            <code>{currentTutorialStep.instruction}</code>
          </div>
          <div className="tutorial-navigation">
            <button onClick={prevStep} disabled={currentStep === 0} className="btn-tutorial">Previous</button>
            <span>Step {currentStep + 1} of {tutorialSteps.length}</span>
            <button onClick={nextStep} disabled={currentStep === tutorialSteps.length - 1} className="btn-tutorial">Next</button>
          </div>
        </article>

        <section className="npm-flow-legend">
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

        <section className="npm-flow-shortcuts">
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

        <section className="npm-flow-use-case">
          <h3>{t.useCase.title}</h3>
          {t.useCase.content.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </section>
      </aside>
    </div>
  );
}