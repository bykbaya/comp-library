import React, { useMemo, useState, useCallback, useEffect } from 'react';
import './MavenFlowGuide.css';

const translations = {
  en: {
    title: 'Interactive Maven Flow Guide',
    eyebrow: 'Step-by-Step Maven Tutorial',
    subtitle: 'Follow the tutorial steps or hover over nodes to explore the Maven workflow interactively with audio cues.',
    debug: 'Engine: SVG',
    nodes: {
      create: { title: 'Create Project', description: 'Generate a new Maven project structure.', highlights: ['Use archetype', 'Configure groupId, artifactId', 'Set up pom.xml'] },
      dependencies: { title: 'Add Dependencies', description: 'Manage project dependencies in pom.xml.', highlights: ['Add dependencies', 'Configure versions', 'Handle scopes'] },
      build: { title: 'Compile & Build', description: 'Compile source code and build the project.', highlights: ['mvn compile', 'Resolve dependencies', 'Generate classes'] },
      test: { title: 'Run Tests', description: 'Execute unit tests and generate reports.', highlights: ['mvn test', 'Run JUnit tests', 'Check test coverage'] },
      package: { title: 'Package Artifact', description: 'Create JAR, WAR, or other deployable artifacts.', highlights: ['mvn package', 'Create deliverables', 'Include resources'] },
      deploy: { title: 'Deploy', description: 'Deploy artifacts to repositories or servers.', highlights: ['mvn deploy', 'Upload to Nexus', 'Release management'] },
    },
    connections: {
      'create-dependencies': 'add deps',
      'dependencies-build': 'mvn compile',
      'build-test': 'mvn test',
      'test-package': 'mvn package',
      'package-deploy': 'mvn deploy',
    },
    tutorial: {
      intro: { title: 'Welcome to Maven Flow', description: 'This interactive guide walks you through the Maven workflow step by step.', nodeId: null, instruction: 'Click Next to start.' },
      create: { title: 'Step 1: Create Project', description: 'Generate a new Maven project.', nodeId: 'create', instruction: 'Run `mvn archetype:generate`.' },
      dependencies: { title: 'Step 2: Add Dependencies', description: 'Configure dependencies in pom.xml.', nodeId: 'dependencies', instruction: 'Add <dependency> tags.' },
      build: { title: 'Step 3: Build Project', description: 'Compile the source code.', nodeId: 'build', instruction: 'Run `mvn compile`.' },
      test: { title: 'Step 4: Run Tests', description: 'Execute tests.', nodeId: 'test', instruction: 'Run `mvn test`.' },
      package: { title: 'Step 5: Package', description: 'Create deployable artifacts.', nodeId: 'package', instruction: 'Run `mvn package`.' },
      deploy: { title: 'Step 6: Deploy', description: 'Deploy to repositories.', nodeId: 'deploy', instruction: 'Run `mvn deploy`.' },
      end: { title: 'Tutorial Complete', description: 'You now understand the Maven flow!', nodeId: null, instruction: 'Explore more Maven phases.' },
    },
    legend: {
      title: 'Legend',
      items: [
        { label: 'Create → Dependencies: Set up project' },
        { label: 'Dependencies → Build: Compile code' },
        { label: 'Build → Test: Run tests' },
        { label: 'Test → Package: Create artifacts' },
      ],
    },
    shortcuts: {
      title: 'Helpful Commands',
      items: [
        { code: 'mvn clean', desc: 'Clean target directory.' },
        { code: 'mvn install', desc: 'Install to local repo.' },
        { code: 'mvn dependency:tree', desc: 'View dependency tree.' },
      ],
    },
    useCase: {
      title: 'Practical Use Case',
      content: [
        '**Developing a Spring Boot Application:** Generate project: `mvn archetype:generate -DgroupId=com.example -DartifactId=myapp`. In pom.xml, add dependencies like `<dependency><groupId>org.springframework.boot</groupId>...</dependency>`. Compile: `mvn compile`. Run tests: `mvn test`. Package: `mvn package` to create JAR. Run: `java -jar target/myapp.jar`. Deploy to server or cloud.',
        '**Tips:** Use profiles for different environments. Run `mvn clean install` to build and install locally. Leverage plugins for code quality.',
        '**Insight:** Maven\'s lifecycle phases automate build processes, ensuring consistent builds and easy integration with CI/CD pipelines.',
      ],
    },
  },
  fr: {
    title: 'Guide Interactif du Flux Maven',
    eyebrow: 'Tutoriel Maven Étape par Étape',
    subtitle: 'Suivez les étapes du tutoriel ou survolez les nœuds pour explorer le workflow Maven de manière interactive avec des indices audio.',
    debug: 'Moteur: SVG',
    nodes: {
      create: { title: 'Créer le Projet', description: 'Générez une nouvelle structure de projet Maven.', highlights: ['Utilisez l\'archétype', 'Configurez groupId, artifactId', 'Mettez en place pom.xml'] },
      dependencies: { title: 'Ajouter les Dépendances', description: 'Gérez les dépendances du projet dans pom.xml.', highlights: ['Ajoutez les dépendances', 'Configurez les versions', 'Gérez les scopes'] },
      build: { title: 'Compiler & Construire', description: 'Compilez le code source et construisez le projet.', highlights: ['mvn compile', 'Résolvez les dépendances', 'Générez les classes'] },
      test: { title: 'Exécuter les Tests', description: 'Exécutez les tests unitaires et générez des rapports.', highlights: ['mvn test', 'Exécutez les tests JUnit', 'Vérifiez la couverture des tests'] },
      package: { title: 'Empaqueter l\'Artefact', description: 'Créez des artefacts déployables JAR, WAR, etc.', highlights: ['mvn package', 'Créez les livrables', 'Incluez les ressources'] },
      deploy: { title: 'Déployer', description: 'Déployez les artefacts vers des dépôts ou serveurs.', highlights: ['mvn deploy', 'Téléchargez vers Nexus', 'Gestion des releases'] },
    },
    connections: {
      'create-dependencies': 'ajouter deps',
      'dependencies-build': 'mvn compile',
      'build-test': 'mvn test',
      'test-package': 'mvn package',
      'package-deploy': 'mvn deploy',
    },
    tutorial: {
      intro: { title: 'Bienvenue dans le Flux Maven', description: 'Ce guide interactif vous guide à travers le workflow Maven étape par étape.', nodeId: null, instruction: 'Cliquez sur Suivant pour commencer.' },
      create: { title: 'Étape 1: Créer le Projet', description: 'Générez un nouveau projet Maven.', nodeId: 'create', instruction: 'Exécutez `mvn archetype:generate`.' },
      dependencies: { title: 'Étape 2: Ajouter les Dépendances', description: 'Configurez les dépendances dans pom.xml.', nodeId: 'dependencies', instruction: 'Ajoutez des balises <dependency>.' },
      build: { title: 'Étape 3: Construire le Projet', description: 'Compilez le code source.', nodeId: 'build', instruction: 'Exécutez `mvn compile`.' },
      test: { title: 'Étape 4: Exécuter les Tests', description: 'Exécutez les tests.', nodeId: 'test', instruction: 'Exécutez `mvn test`.' },
      package: { title: 'Étape 5: Empaqueter', description: 'Créez des artefacts déployables.', nodeId: 'package', instruction: 'Exécutez `mvn package`.' },
      deploy: { title: 'Étape 6: Déployer', description: 'Déployez vers les dépôts.', nodeId: 'deploy', instruction: 'Exécutez `mvn deploy`.' },
      end: { title: 'Tutoriel Terminé', description: 'Vous comprenez maintenant le flux Maven!', nodeId: null, instruction: 'Explorez plus de phases Maven.' },
    },
    legend: {
      title: 'Légende',
      items: [
        { label: 'Créer → Dépendances: Mettre en place le projet' },
        { label: 'Dépendances → Construire: Compiler le code' },
        { label: 'Construire → Tester: Exécuter les tests' },
        { label: 'Tester → Empaqueter: Créer les artefacts' },
      ],
    },
    shortcuts: {
      title: 'Commandes Utiles',
      items: [
        { code: 'mvn clean', desc: 'Nettoyez le répertoire target.' },
        { code: 'mvn install', desc: 'Installez dans le repo local.' },
        { code: 'mvn dependency:tree', desc: 'Affichez l\'arbre des dépendances.' },
      ],
    },
    useCase: {
      title: 'Cas d\'Usage Pratique',
      content: [
        '**Développer une Application Spring Boot:** Générez le projet: `mvn archetype:generate -DgroupId=com.example -DartifactId=myapp`. Dans pom.xml, ajoutez des dépendances comme `<dependency><groupId>org.springframework.boot</groupId>...</dependency>`. Compilez: `mvn compile`. Exécutez les tests: `mvn test`. Empaquetez: `mvn package` pour créer le JAR. Exécutez: `java -jar target/myapp.jar`. Déployez vers le serveur ou le cloud.',
        '**Conseils:** Utilisez des profils pour différents environnements. Exécutez `mvn clean install` pour construire et installer localement. Tirez parti des plugins pour la qualité du code.',
        '**Perspicacité:** Les phases du cycle de vie de Maven automatisent les processus de construction, assurant des constructions cohérentes et une intégration facile avec les pipelines CI/CD.',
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

export default function MavenFlowGuide() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nodes = useMemo(
    () => [
      {
        id: 'create',
        title: t.nodes.create.title,
        description: t.nodes.create.description,
        highlights: t.nodes.create.highlights,
        position: [-6.4, 2.8, 0],
        color: '#38bdf8',
        activeColor: '#0ea5e9',
        iconGlyph: 'CRT',
        radius: 1.4,
        primaryCommand: 'mvn archetype:generate',
        tone: 320,
      },
      {
        id: 'dependencies',
        title: t.nodes.dependencies.title,
        description: t.nodes.dependencies.description,
        highlights: t.nodes.dependencies.highlights,
        position: [-2, 2.8, 0],
        color: '#f59e0b',
        activeColor: '#fbbf24',
        iconGlyph: 'DEP',
        radius: 1.25,
        primaryCommand: '<dependency>...</dependency>',
        tone: 420,
      },
      {
        id: 'build',
        title: t.nodes.build.title,
        description: t.nodes.build.description,
        highlights: t.nodes.build.highlights,
        position: [2.4, 2.8, 0],
        color: '#a855f7',
        activeColor: '#c084fc',
        iconGlyph: 'BLD',
        radius: 1.3,
        primaryCommand: 'mvn compile',
        tone: 500,
      },
      {
        id: 'test',
        title: t.nodes.test.title,
        description: t.nodes.test.description,
        highlights: t.nodes.test.highlights,
        position: [6.8, 2.8, 0],
        color: '#22d3ee',
        activeColor: '#67e8f9',
        iconGlyph: 'TST',
        radius: 1.45,
        primaryCommand: 'mvn test',
        tone: 610,
      },
      {
        id: 'package',
        title: t.nodes.package.title,
        description: t.nodes.package.description,
        highlights: t.nodes.package.highlights,
        position: [2.4, -2.24, 0],
        color: '#34d399',
        activeColor: '#6ee7b7',
        iconGlyph: 'PKG',
        radius: 1.35,
        primaryCommand: 'mvn package',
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
        iconGlyph: 'DPL',
        radius: 1.2,
        primaryCommand: 'mvn deploy',
        tone: 360,
      },
    ],
    [t]
  );

  const connections = useMemo(
    () => [
      {
        from: 'create',
        to: 'dependencies',
        label: t.connections['create-dependencies'],
        color: '#38bdf8',
      },
      {
        from: 'dependencies',
        to: 'build',
        label: t.connections['dependencies-build'],
        color: '#a855f7',
      },
      {
        from: 'build',
        to: 'test',
        label: t.connections['build-test'],
        color: '#22d3ee',
      },
      {
        from: 'test',
        to: 'package',
        label: t.connections['test-package'],
        color: '#34d399',
      },
      {
        from: 'package',
        to: 'deploy',
        label: t.connections['package-deploy'],
        color: '#f97316',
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
      id: 'create',
      title: t.tutorial.create.title,
      description: t.tutorial.create.description,
      nodeId: 'create',
      instruction: t.tutorial.create.instruction,
    },
    {
      id: 'dependencies',
      title: t.tutorial.dependencies.title,
      description: t.tutorial.dependencies.description,
      nodeId: 'dependencies',
      instruction: t.tutorial.dependencies.instruction,
    },
    {
      id: 'build',
      title: t.tutorial.build.title,
      description: t.tutorial.build.description,
      nodeId: 'build',
      instruction: t.tutorial.build.instruction,
    },
    {
      id: 'test',
      title: t.tutorial.test.title,
      description: t.tutorial.test.description,
      nodeId: 'test',
      instruction: t.tutorial.test.instruction,
    },
    {
      id: 'package',
      title: t.tutorial.package.title,
      description: t.tutorial.package.description,
      nodeId: 'package',
      instruction: t.tutorial.package.instruction,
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
      <div className="maven-svg">
        <svg viewBox={`0 0 ${viewW} ${viewH}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Maven flow map">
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
    <div className="maven-flow-guide">
      <section className="maven-flow-viewport" aria-label="Maven workflow visualisation">
        {renderSVG()}
      </section>
      <aside className="maven-flow-overlay" aria-live="polite">
        <header className="maven-flow-header">
          <div className="maven-debug" aria-hidden="true">{t.debug}</div>
          <p className="maven-flow-eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="maven-flow-subtitle">
            {t.subtitle}
          </p>
          <button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} className="lang-toggle">
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
        </header>

        <article className="maven-flow-active-card">
          <h2>{currentTutorialStep.title}</h2>
          <p>{currentTutorialStep.description}</p>
          <div className="maven-flow-command">
            <span>Instruction</span>
            <code>{currentTutorialStep.instruction}</code>
          </div>
          <div className="tutorial-navigation">
            <button onClick={prevStep} disabled={currentStep === 0} className="btn-tutorial">Previous</button>
            <span>Step {currentStep + 1} of {tutorialSteps.length}</span>
            <button onClick={nextStep} disabled={currentStep === tutorialSteps.length - 1} className="btn-tutorial">Next</button>
          </div>
        </article>

        <section className="maven-flow-legend">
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

        <section className="maven-flow-shortcuts">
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

        <section className="maven-flow-use-case">
          <h3>{t.useCase.title}</h3>
          {t.useCase.content.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </section>
      </aside>
    </div>
  );
}