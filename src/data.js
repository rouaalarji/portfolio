// Modifie ce fichier pour mettre à jour tout le portfolio.
export const profile = {
  name: 'Roua Alarji',
  title: 'Étudiante ingénieure en génie logiciel, développeuse full-stack et IA',
  intro:
    "Je construis des interfaces React claires et rapides, et je cherche un stage PFE de 4 à 6 mois à partir de janvier 2027.",
  about:
    "Je suis en 3e année du cycle ingénieur Génie Logiciel et Systèmes d'Information à l'ISIMG, après une licence en informatique de gestion. J'ai effectué quatre stages, dont deux chez CPG, où je développe une application web de suivi des présences et des congés. J'aime passer d'une maquette à une application déployée, avec React côté interface et Node, NestJS ou FastAPI côté serveur.",
  github: 'https://github.com/rouaalarji',
  linkedin: '', // ex: 'https://www.linkedin.com/in/ton-profil'
  email: '', // ex: 'roua@exemple.com'
  cv: '', // ex: '/cv-roua-alarji.pdf' (mets le PDF dans le dossier public/)
}

export const skills = [
  { group: 'Interface', items: ['React', 'JavaScript', 'TypeScript', 'React-Bootstrap', 'Redux Toolkit', 'React Router', 'Flutter'] },
  { group: 'Serveur et IA', items: ['Node.js', 'NestJS', 'FastAPI', 'Python', 'LLM', 'LangGraph', 'RAG'] },
  { group: 'Outils', items: ['Git', 'GitHub', 'Docker', 'Jenkins', 'Postman', 'Vercel'] },
]

// category : sert aux filtres. image : optionnel, chemin dans public/ (ex: '/shots/mystore.png')
export const projects = [
  {
    title: 'My Store',
    category: 'Interface',
    summary: "Landing page d'une boutique en ligne : navbar, carrousel, cartes produits et bouton d'ajout au panier.",
    tags: ['React', 'React-Bootstrap', 'CSS'],
    demo: 'https://my-store-isimgb.vercel.app',
    code: 'https://github.com/rouaalarji/myStore',
  },
  {
    title: 'Social Landing',
    category: 'Interface',
    summary: "Landing page pour un réseau social, construite avec des composants React réutilisables.",
    tags: ['React', 'CSS'],
    demo: 'https://social-landing-roan.vercel.app/',
    code: 'https://github.com/rouaalarji/social-landing',
  },
  {
    title: 'FIFA App',
    category: 'Interface',
    summary: "Joueurs et matchs affichés sous forme de cartes, générées à partir de tableaux de données transmis par props.",
    tags: ['React', 'Props', 'React-Bootstrap'],
    demo: 'https://fifa-zsyo-kappa.vercel.app/',
    code: 'https://github.com/rouaalarji/fifa',
  },
  // Les 5 compétences principales
  // useState : stocker et modifier une valeur.
  // onClick : détecter un clic.
// Props : transmettre les données aux composants.
// filter() : filtrer une liste.
// map() : afficher plusieurs produits
  {
    title: 'Food App',
    category: 'Interface',
    summary: "Application autour de la cuisine, organisée en composants réutilisables.",
    tags: ['React', 'React-Bootstrap'],
    demo: 'https://food-app-isimgb.vercel.app',
    code: 'https://github.com/rouaalarji/food-app',
  },
  {
    title: 'Travel Destinations',
    category: 'Navigation',
    summary: "Catalogue de destinations avec une page de détails par destination, une URL dédiée et un retour à l'accueil.",
    tags: ['React Router', 'useParams', 'useNavigate'],
    demo: 'https://travel-destinations-app-gilt.vercel.app/',
    code: 'https://github.com/rouaalarji/Travel-Destinations-app',
  },
  {
    title: 'Game Library',
    category: 'État global',
    summary: "Gestion d'une collection de jeux vidéo : ajout, modification et suppression avec un état global partagé.",
    tags: ['Redux Toolkit', 'React', 'CRUD'],
    demo: 'https://game-library-theta.vercel.app/',
    code: 'https://github.com/rouaalarji/game-library',
  },
  {
    title: 'ContactBook',
    category: 'API',
    summary: "Répertoire de contacts chargé depuis une API, avec recherche par nom, état de chargement et gestion des erreurs.",
    tags: ['Axios', 'useEffect', 'API REST'],
    demo: 'https://contact-book-one-delta.vercel.app/',
    code: 'https://github.com/rouaalarji/contact-book',
  },
]

export const roles = ['Développeuse React', 'Full-Stack JavaScript', 'Ingénieure logiciel', 'Passionnée d\'IA']

export const stats = [
  { n: 7, label: 'projets en ligne' },
  { n: 4, label: 'stages réalisés' },
  { n: 2027, label: 'diplôme ingénieur' },
]

export const timeline = [
  { when: '2024 à 2027', title: 'Cycle ingénieur Génie Logiciel et Systèmes d\'Information', place: 'ISIMG', text: 'React, Redux, API, Node, NestJS, FastAPI, Flutter et IA.' },
  { when: 'Stages', title: 'CPG Redeyef, CPG Metlaoui, Sfectoria', place: 'Quatre stages au total', text: 'Dont une application web de suivi des présences, des absences et des congés pour CPG Redeyef.' },
  { when: 'Avant', title: 'Licence en informatique de gestion', place: 'ISGGB', text: 'PFE de licence : un CRM complet. Bonne connaissance d\'Odoo et des tableaux de bord.' },
]
