import React, { useMemo, useState, useCallback, useEffect } from 'react';
import './GitFlowGuide.css';

const translations = {
  en: {
    title: 'Interactive Git Flow Guide',
    eyebrow: 'Step-by-Step Git Tutorial',
    subtitle: 'Follow the tutorial steps or hover over nodes to explore the Git workflow interactively with audio cues.',
    debug: 'Engine: SVG',
    nodes: {
      workspace: { title: 'Working Directory', description: 'Modify project files locally before adding them to Git.', highlights: ['Edit files freely', 'Run tests or linting', 'Inspect changes with `git status`'] },
      staging: { title: 'Staging Area', description: 'Bundle selected changes into a snapshot to prepare for commit.', highlights: ['Stage files with `git add`', 'View staged diff with `git diff --staged`', 'Unstage via `git restore --staged`'] },
      local: { title: 'Local Repository', description: 'Create commits that live in your local Git history.', highlights: ['Commit staged work', 'Re-write history carefully', 'Inspect branches locally'] },
      remote: { title: 'Remote Repository', description: 'Synchronise with your team through the origin server.', highlights: ['Push new commits upstream', 'Pull before new work', 'Review logs before merging'] },
      collab: { title: 'Collaboration Layer', description: 'Open pull requests, trigger CI, and review code together.', highlights: ['Open PRs with context', 'Run automated checks', 'Collect review feedback'] },
      history: { title: 'Historical Timeline', description: 'Visualise the commit graph, tags, and release checkpoints.', highlights: ['Inspect log with `git log --oneline`', 'Tag releases', 'Trace merges and rebases'] },
    },
    connections: {
      'workspace-staging': 'git add',
      'staging-local': 'git commit',
      'local-remote': 'git push',
      'remote-local': 'git pull',
      'local-collab': 'open PR',
      'collab-history': 'merge',
      'history-workspace': 'checkout',
    },
    tutorial: {
      intro: { title: 'Welcome to Git Flow', description: 'This interactive guide walks you through the Git workflow step by step. Hover over nodes to explore, or follow the tutorial.', instruction: 'Click Next to start.' },
      workspace: { title: 'Step 1: Working Directory', description: 'Start here. Edit your files locally.', instruction: 'Run `git status` to see changes.' },
      staging: { title: 'Step 2: Staging Area', description: 'Stage your changes before committing.', instruction: 'Use `git add .` to stage all changes.' },
      local: { title: 'Step 3: Local Repository', description: 'Commit your staged changes.', instruction: 'Commit with `git commit -m "message"`.' },
      remote: { title: 'Step 4: Remote Repository', description: 'Push commits to the remote server.', instruction: 'Push using `git push origin main`.' },
      collab: { title: 'Step 5: Collaboration', description: 'Open pull requests for team review.', instruction: 'Create PR with `gh pr create`.' },
      history: { title: 'Step 6: History', description: 'Explore commit history and branches.', instruction: 'View log with `git log --graph`.' },
      end: { title: 'Tutorial Complete', description: 'You now understand the Git flow!', instruction: 'Feel free to explore more.' },
    },
    legend: {
      title: 'Legend',
      items: [
        { label: 'Workspace → Staging: Prepare snapshots' },
        { label: 'Stage → Local: Craft commits' },
        { label: 'Local ↔ Remote: Sync with team' },
        { label: 'Local → PR: Collaborate & review' },
      ],
    },
    shortcuts: {
      title: 'Helpful aliases',
      items: [
        { code: 'git commit -am "msg"', desc: 'Stage tracked changes and commit at once.' },
        { code: 'git switch -c feature/x', desc: 'Create and move to a focused branch.' },
        { code: 'git fetch --prune', desc: 'Align local refs with remote state.' },
      ],
    },
    useCase: {
      title: 'Practical Use Case',
      content: [
        '**Collaborating on a React Web App:** Imagine working on a team project. You start by editing files locally in your workspace. Use `git status` to check changes, then stage them with `git add .`. Commit with `git commit -m "Add user authentication"`. Push to the remote with `git push origin feature/auth`. Open a pull request on GitHub for review. Merge after approval.',
        '**Tips:** Always pull before pushing to avoid conflicts. Use descriptive commit messages. Branch for features to keep main clean.',
        '**Insight:** Git\'s distributed nature allows offline work and easy collaboration, reducing merge conflicts through branching strategies.',
      ],
    },
  },
  fr: {
    title: 'Guide Interactif du Flux Git',
    eyebrow: 'Tutoriel Git Étape par Étape',
    subtitle: 'Suivez les étapes du tutoriel ou survolez les nœuds pour explorer le workflow Git de manière interactive avec des indices audio.',
    debug: 'Moteur: SVG',
    nodes: {
      workspace: { title: 'Répertoire de Travail', description: 'Modifiez les fichiers du projet localement avant de les ajouter à Git.', highlights: ['Éditez les fichiers librement', 'Exécutez des tests ou du linting', 'Inspectez les changements avec `git status`'] },
      staging: { title: 'Zone de Staging', description: 'Regroupez les changements sélectionnés dans un instantané pour préparer le commit.', highlights: ['Stagez les fichiers avec `git add`', 'Affichez le diff stagé avec `git diff --staged`', 'Déstagez via `git restore --staged`'] },
      local: { title: 'Dépôt Local', description: 'Créez des commits qui vivent dans votre historique Git local.', highlights: ['Commitez le travail stagé', 'Réécrivez l\'historique avec soin', 'Inspectez les branches localement'] },
      remote: { title: 'Dépôt Distant', description: 'Synchronisez avec votre équipe via le serveur origin.', highlights: ['Poussez les nouveaux commits en amont', 'Tirez avant le nouveau travail', 'Examinez les logs avant de fusionner'] },
      collab: { title: 'Couche de Collaboration', description: 'Ouvrez des pull requests, déclenchez CI, et révisez le code ensemble.', highlights: ['Ouvrez des PR avec contexte', 'Exécutez des vérifications automatisées', 'Collectez les retours de révision'] },
      history: { title: 'Chronologie Historique', description: 'Visualisez le graphe des commits, les tags, et les points de contrôle de release.', highlights: ['Inspectez le log avec `git log --oneline`', 'Taggez les releases', 'Tracez les fusions et rebases'] },
    },
    connections: {
      'workspace-staging': 'git add',
      'staging-local': 'git commit',
      'local-remote': 'git push',
      'remote-local': 'git pull',
      'local-collab': 'ouvrir PR',
      'collab-history': 'fusionner',
      'history-workspace': 'checkout',
    },
    tutorial: {
      intro: { title: 'Bienvenue dans le Flux Git', description: 'Ce guide interactif vous guide à travers le workflow Git étape par étape. Survolez les nœuds pour explorer, ou suivez le tutoriel.', instruction: 'Cliquez sur Suivant pour commencer.' },
      workspace: { title: 'Étape 1: Répertoire de Travail', description: 'Commencez ici. Éditez vos fichiers localement.', instruction: 'Exécutez `git status` pour voir les changements.' },
      staging: { title: 'Étape 2: Zone de Staging', description: 'Stagez vos changements avant de commiter.', instruction: 'Utilisez `git add .` pour stager tous les changements.' },
      local: { title: 'Étape 3: Dépôt Local', description: 'Commitez vos changements stagés.', instruction: 'Commitez avec `git commit -m "message"`.' },
      remote: { title: 'Étape 4: Dépôt Distant', description: 'Poussez les commits vers le serveur distant.', instruction: 'Poussez en utilisant `git push origin main`.' },
      collab: { title: 'Étape 5: Collaboration', description: 'Ouvrez des pull requests pour la révision d\'équipe.', instruction: 'Créez PR avec `gh pr create`.' },
      history: { title: 'Étape 6: Historique', description: 'Explorez l\'historique des commits et branches.', instruction: 'Affichez le log avec `git log --graph`.' },
      end: { title: 'Tutoriel Terminé', description: 'Vous comprenez maintenant le flux Git!', instruction: 'N\'hésitez pas à explorer plus.' },
    },
    legend: {
      title: 'Légende',
      items: [
        { label: 'Espace de travail → Staging: Préparer les instantanés' },
        { label: 'Staging → Local: Créer des commits' },
        { label: 'Local ↔ Distant: Synchroniser avec l\'équipe' },
        { label: 'Local → PR: Collaborer et réviser' },
      ],
    },
    shortcuts: {
      title: 'Alias utiles',
      items: [
        { code: 'git commit -am "msg"', desc: 'Stager les changements suivis et commiter en une fois.' },
        { code: 'git switch -c feature/x', desc: 'Créer et passer à une branche focalisée.' },
        { code: 'git fetch --prune', desc: 'Aligner les refs locales avec l\'état distant.' },
      ],
    },
    useCase: {
      title: 'Cas d\'Usage Pratique',
      content: [
        '**Collaborer sur une App Web React:** Imaginez travailler sur un projet d\'équipe. Vous commencez par éditer les fichiers localement dans votre espace de travail. Utilisez `git status` pour vérifier les changements, puis stagez-les avec `git add .`. Commitez avec `git commit -m "Ajouter l\'authentification utilisateur"`. Poussez vers le distant avec `git push origin feature/auth`. Ouvrez une pull request sur GitHub pour révision. Fusionnez après approbation.',
        '**Conseils:** Toujours tirer avant de pousser pour éviter les conflits. Utilisez des messages de commit descriptifs. Branchez pour les fonctionnalités pour garder main propre.',
        '**Perspicacité:** La nature distribuée de Git permet le travail hors ligne et une collaboration facile, réduisant les conflits de fusion grâce aux stratégies de branchement.',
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

// 2D-only implementation below. Three.js components removed to simplify the experience.

export default function GitFlowGuide() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nodes = useMemo(
    () => [
      {
        id: 'workspace',
        title: t.nodes.workspace.title,
        description: t.nodes.workspace.description,
        highlights: t.nodes.workspace.highlights,
        position: [-6.4, 2.8, 0],
        color: '#38bdf8',
        activeColor: '#0ea5e9',
        iconGlyph: 'WD',
        radius: 1.4,
        primaryCommand: 'git status',
        tone: 320,
      },
      {
        id: 'staging',
        title: t.nodes.staging.title,
        description: t.nodes.staging.description,
        highlights: t.nodes.staging.highlights,
        position: [-2, 2.8, 0],
        color: '#f59e0b',
        activeColor: '#fbbf24',
        iconGlyph: 'ST',
        radius: 1.25,
        primaryCommand: 'git add .',
        tone: 420,
      },
      {
        id: 'local',
        title: t.nodes.local.title,
        description: t.nodes.local.description,
        highlights: t.nodes.local.highlights,
        position: [2.4, 2.8, 0],
        color: '#a855f7',
        activeColor: '#c084fc',
        iconGlyph: 'CM',
        radius: 1.3,
        primaryCommand: 'git commit -m "message"',
        tone: 500,
      },
      {
        id: 'remote',
        title: t.nodes.remote.title,
        description: t.nodes.remote.description,
        highlights: t.nodes.remote.highlights,
        position: [6.8, 2.8, 0],
        color: '#22d3ee',
        activeColor: '#67e8f9',
        iconGlyph: 'RM',
        radius: 1.45,
        primaryCommand: 'git push origin main',
        tone: 610,
      },
      {
        id: 'collab',
        title: t.nodes.collab.title,
        description: t.nodes.collab.description,
        highlights: t.nodes.collab.highlights,
        position: [2.4, -2.24, 0],
        color: '#34d399',
        activeColor: '#6ee7b7',
        iconGlyph: 'PR',
        radius: 1.35,
        primaryCommand: 'gh pr create',
        tone: 560,
      },
      {
        id: 'history',
        title: t.nodes.history.title,
        description: t.nodes.history.description,
        highlights: t.nodes.history.highlights,
        position: [-2.4, -2.24, 0],
        color: '#f97316',
        activeColor: '#fb923c',
        iconGlyph: 'HG',
        radius: 1.2,
        primaryCommand: 'git log --graph',
        tone: 360,
      },
    ],
    [t]
  );

  const connections = useMemo(
    () => [
      {
        from: 'workspace',
        to: 'staging',
        label: t.connections['workspace-staging'],
        color: '#38bdf8',
      },
      {
        from: 'staging',
        to: 'local',
        label: t.connections['staging-local'],
        color: '#a855f7',
      },
      {
        from: 'local',
        to: 'remote',
        label: t.connections['local-remote'],
        color: '#22d3ee',
      },
      {
        from: 'remote',
        to: 'local',
        label: t.connections['remote-local'],
        color: '#0ea5e9',
      },
      {
        from: 'local',
        to: 'collab',
        label: t.connections['local-collab'],
        color: '#34d399',
      },
      {
        from: 'collab',
        to: 'history',
        label: t.connections['collab-history'],
        color: '#f97316',
      },
      {
        from: 'history',
        to: 'workspace',
        label: t.connections['history-workspace'],
        color: '#f59e0b',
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
  }, []);

  // Tutorial state
  const [currentStep, setCurrentStep] = useState(0);
  const tutorialSteps = useMemo(() => [
    {
      id: 'intro',
      title: t.tutorial.intro.title,
      description: t.tutorial.intro.description,
      nodeId: null,
      instruction: t.tutorial.intro.instruction,
    },
    {
      id: 'workspace',
      title: t.tutorial.workspace.title,
      description: t.tutorial.workspace.description,
      nodeId: 'workspace',
      instruction: t.tutorial.workspace.instruction,
    },
    {
      id: 'staging',
      title: t.tutorial.staging.title,
      description: t.tutorial.staging.description,
      nodeId: 'staging',
      instruction: t.tutorial.staging.instruction,
    },
    {
      id: 'local',
      title: t.tutorial.local.title,
      description: t.tutorial.local.description,
      nodeId: 'local',
      instruction: t.tutorial.local.instruction,
    },
    {
      id: 'remote',
      title: t.tutorial.remote.title,
      description: t.tutorial.remote.description,
      nodeId: 'remote',
      instruction: t.tutorial.remote.instruction,
    },
    {
      id: 'collab',
      title: t.tutorial.collab.title,
      description: t.tutorial.collab.description,
      nodeId: 'collab',
      instruction: t.tutorial.collab.instruction,
    },
    {
      id: 'history',
      title: t.tutorial.history.title,
      description: t.tutorial.history.description,
      nodeId: 'history',
      instruction: t.tutorial.history.instruction,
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
  const isTutorialMode = true; // Toggle if needed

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

  // Simple SVG renderer (2D) using the same nodes/connections data
  const renderSVG = useCallback(() => {
    const viewW = 680;
    const viewH = 420;
    const scale = 40; // world units -> px

    const toXY = (pos) => {
      const x = viewW / 2 + pos[0] * scale;
      const y = viewH / 2 - pos[1] * scale;
      return [x, y];
    };

    return (
      <div className="git-svg">
        <svg viewBox={`0 0 ${viewW} ${viewH}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Git flow map">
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
            // simple quadratic curve control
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
                <text x={(fx + tx) / 2} y={(fy + ty) / 2 - (c.label === 'git pull' ? 40 : 28)} fontSize={12} fill="#cbd5f5" textAnchor="middle">{c.label === 'git push' ? 'git push →' : c.label === 'git pull' ? '← git pull' : c.label}</text>
                {/* File movement animation */}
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
              <g key={`n-${n.id}`} className="svg-node" transform={`translate(${x}, ${y})`}>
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
  }, [nodes, connections, handleHoverNode, playTone, currentTutorialStep, isTutorialMode]);  return (
    <div className="git-flow-guide">
      <section className="git-flow-viewport" aria-label="Git workflow visualisation">
        {renderSVG()}
      </section>      <aside className="git-flow-overlay" aria-live="polite">
        <header className="git-flow-header">
          <div className="git-debug" aria-hidden="true">{t.debug}</div>
          <p className="git-flow-eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="git-flow-subtitle">
            {t.subtitle}
          </p>
          <button onClick={() => setLang(lang === 'en' ? 'fr' : 'en')} className="lang-toggle">
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
        </header>

        <article className="git-flow-active-card">
          <h2>{currentTutorialStep.title}</h2>
          <p>{currentTutorialStep.description}</p>
          <div className="git-flow-command">
            <span>Instruction</span>
            <code>{currentTutorialStep.instruction}</code>
          </div>
          <div className="tutorial-navigation">
            <button onClick={prevStep} disabled={currentStep === 0} className="btn-tutorial">Previous</button>
            <span>Step {currentStep + 1} of {tutorialSteps.length}</span>
            <button onClick={nextStep} disabled={currentStep === tutorialSteps.length - 1} className="btn-tutorial">Next</button>
          </div>
        </article>

        <section className="git-flow-legend">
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

        <section className="git-flow-shortcuts">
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

        <section className="git-flow-use-case">
          <h3>{t.useCase.title}</h3>
          {t.useCase.content.map((para, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </section>
      </aside>
    </div>
  );
}
