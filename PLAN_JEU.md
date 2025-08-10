# Plan de développement du jeu éducatif

## 1. Cadre général

- Plate-forme : application web (React).  
- Fallback : pages HTML/CSS/JS pures si blocage React.  
- Objectif pédagogique : reconnaissance de lettres et formation de mots par gestes.  

## 2. Architecture & stack

- Front-end : React (Create React App ou Vite)  
- 3D : Three.js (ou Babylon.js via react-three-fiber)  
- Suivi main : MediaPipe Hands (JS)  
- UI overlay : composants React + TailwindCSS ou CSS Modules  
- State management : Context API ou Zustand  

## 3. Étapes d’implémentation détaillées

### Phase 0 – Préparation

1. Créer le projet React (npm init ou `create-react-app`) ou dossier HTML/CSS si besoin.  
2. Installer dépendances : `three`, `@mediapipe/hands`, `react-three-fiber`, `tailwindcss`.  
3. Configurer Tailwind/PostCSS (ou préparer styles CSS).  

### Phase 1 – Pipeline vidéo & tracking

1. Intégrer composant `<HandTracker />` qui initialise MediaPipe Hands.  
2. Exposer les coordonnées 3D des points clés de la main dans un contexte React.  
3. Afficher un canvas vidéo sous le DOM et tester le tracking (points de repère).  

### Phase 2 – Scène 3D de base

1. Créer composant `<ThreeScene />` avec react-three-fiber.  
2. Charger un modèle simple (cube) pour valider l’affichage 3D.  
3. Relier la position du curseur main (index) à un pointeur 3D.  

### Phase 3 – Lettres 3D & interactions (Niveau 1)

1. Importer/générer les modèles glTF des lettres A–Z.  
2. Disposer les lettres dans la scène, flottantes.  
3. Détecter collision “curseur main” ↔ “lettre” via un rayon (raycaster).  
4. Surbrillance + son à la sélection.  
5. Validation LLM-assistée : “Montre-moi le code du composant `<Letter />`”.  

### Phase 4 – Formation de mot (Niveau 2)

1. Afficher un indice (texte ou image) en overlay HTML.  
2. Créer zone d’assemblage virtuelle (boîte 3D).  
3. Permettre arrimage de chaque lettre sélectionnée dans la zone, dans l’ordre.  
4. Bouton “Valider” par geste pince pouce-index.  
5. Feedback positif/négatif, score et timer.  

### Phase 5 – Progression & UI finale

1. Menu de sélection de thème (animaux, couleurs…).  
2. Enchaînement de niveaux + écran récapitulatif du score.  
3. Écran tutoriel interactif (petits guides textuels).  
4. Optimisation responsive / mobile (si possible).  

## 4. Découpage LLM-friendly

Pour chaque sous-tâche, poser une question précise au LLM, par exemple :  
- “Génère un composant HandTracker qui initialise MediaPipe Hands en React.”  
- “Exemple de scène Three.js dans React via react-three-fiber.”  
- “Comment implémenter un raycaster pour détecter une collision point→mesh ?”  

## 5. Tests & itérations

- Jouer chaque niveau, ajuster seuils de détection (distance main/objet).  
- Ajouter logs et UI debug (afficher coordonnées).  
- Rédiger cas de test unitaires sur la logique de formation de mot.  

## 6. Déploiement

- Build React (`npm run build`)  
- Hébergement sur Netlify / Vercel ou hébergement statique  
- Monitoring : analytique d’utilisation, retours utilisateurs  
