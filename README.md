# Portfolio Roua (React + Bootstrap)

## Lancer en local
1. Installer Node.js (https://nodejs.org, version LTS)
2. Dans ce dossier : `npm install` puis `npm run dev`
3. Ouvrir l'adresse affichée (http://localhost:5173)

## A personnaliser
- Textes FR/EN : `src/i18n.js`
- Couleurs : début de `src/styles.css`
- Photo : `public/photo.jpg` ; CV : `public/cv-fr.pdf` et `public/cv-en.pdf`
- Remplacer `[Nom]` dans `src/components/Hero.jsx`

## Déployer
Pousser sur GitHub puis importer le dépôt sur vercel.com (Framework : Vite). Build : `npm run build`, dossier : `dist`.
