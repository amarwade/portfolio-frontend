// Contenu éditorial des projets, rédigé localement : il est affiché immédiatement
// et reste prioritaire sur les champs renvoyés par l'API (titre, description…).
// L'API sert à savoir quels projets existent et à en ajouter de nouveaux ; le
// site reste ainsi complet si le backend est en veille.
//
// Champs :
// - featured     : projet mis en avant sous forme d'étude de cas
// - context      : cadre du projet (académique, équipe, personnel…)
// - summary      : le problème traité, en une ou deux phrases
// - highlights   : ce que j'ai réalisé, une action concrète par ligne
// - architecture : couches principales, de l'interface aux données
// - addons       : briques transverses (sécurité, CI…) affichées sous le schéma
// - tech         : technologies, séparées par des virgules (format de l'API)
// - githubLink / demoLink : liens vers le code et la version en ligne
export const fallbackProjects = [
  {
    id: 2,
    featured: true,
    title: "Blog communautaire sécurisé",
    context: "Projet de fin d'études",
    summary:
      "Une plateforme de blog où les membres publient des articles et les commentent, et où les administrateurs gèrent les rôles. L'enjeu : un contrôle d'accès fiable sans réinventer l'authentification.",
    highlights: [
      "Authentification déléguée à Keycloak (OAuth2) et contrôle d'accès par rôles avec Spring Security",
      "Backend Spring Boot en architecture MVC, exposé via une API REST",
      "Interface Vaadin responsive, structurée selon le modèle MVP",
      "Appels asynchrones avec CompletableFuture",
    ],
    architecture: ["Vaadin · MVP", "Spring Boot · MVC", "MySQL"],
    addons: ["Keycloak", "OAuth2", "Spring Security"],
    tech: "Java, Spring Boot, Spring Security, Keycloak, OAuth2, Vaadin, MySQL, REST API",
    githubLink: "https://github.com/amarwade/projet-blog-fin-d-etude",
  },
  {
    id: 7,
    featured: true,
    title: "Gestion des emprunts d'ordinateurs",
    context: "Projet d'équipe · Scrum · 5 personnes",
    summary:
      "Une application web pour suivre les prêts d'ordinateurs. Dans l'équipe, j'ai pris en charge le backend, la base de données et la sécurité.",
    highlights: [
      "Backend Node.js / Express et interface d'administration des prêts",
      "Migration de la persistance d'un fichier CSV vers SQLite, avec des migrations versionnées",
      "Mots de passe hachés avec bcrypt, sessions en cookie httpOnly / sameSite, limitation des tentatives de connexion",
      "Workflow GitHub Actions qui construit l'image Docker et vérifie le démarrage de l'application",
    ],
    architecture: ["Interface d'administration", "Node.js · Express", "SQLite"],
    addons: ["bcrypt", "Docker", "GitHub Actions"],
    tech: "Node.js, Express, SQLite, bcrypt, Docker, GitHub Actions, Scrum",
    githubLink: "https://github.com/amarwade/Gestion_emprunt",
  },
  {
    id: 1,
    featured: true,
    title: "Portfolio full stack",
    context: "Projet personnel · en production",
    summary:
      "Le site que vous consultez : un frontend React et une API Spring Boot, déployés séparément et conçus de A à Z.",
    highlights: [
      "API REST Spring Boot qui sert les projets et reçoit les messages du formulaire de contact",
      "Base PostgreSQL hébergée sur Neon, API déployée sur Render, frontend sur Vercel",
      "Le frontend embarque une copie des projets et reste complet quand l'API est en veille",
    ],
    architecture: ["React · Vercel", "Spring Boot · Render", "PostgreSQL · Neon"],
    tech: "React, Spring Boot, PostgreSQL, REST API, Neon, Render, Vercel",
    githubLink: "https://github.com/amarwade/portfolio-frontend",
    liveNote: "Vous êtes dessus",
  },
  {
    id: 8,
    title: "Supervision d'une unité de production",
    context: "Informatique industrielle",
    summary:
      "Interface de supervision d'une unité de production de jus qui communique en Modbus TCP. J'ai construit la table d'échanges et écrit les algorithmes de supervision.",
    tech: "Python, pygame, Modbus TCP",
    githubLink: "https://github.com/amarwade/supervision-d-une-unite-de-production",
  },
  {
    id: 4,
    title: "Daral bi, vente de bétail",
    context: "Application web",
    summary:
      "Plateforme de mise en relation entre vendeurs et acheteurs de bétail : publication d'annonces, consultation des offres et gestion des utilisateurs.",
    tech: "PHP, JavaScript, MySQL, HTML, CSS",
    githubLink: "https://github.com/m0hameddiagne/Daral-Bi-Vente-de-betails",
  },
  {
    id: 3,
    title: "Gestion de dépenses",
    context: "Application console",
    summary:
      "Suivi et catégorisation des dépenses personnelles, structuré en MVC selon les principes SOLID, avec persistance sur fichiers.",
    tech: "Java, POO, File I/O",
    githubLink: "https://github.com/amarwade/gestion-depenses",
  },
  {
    id: 6,
    title: "Commandes de restaurant",
    context: "Application console",
    summary:
      "Simulation des commandes d'un restaurant : clients, plats commandés et calcul automatique des montants, avec des structures C.",
    tech: "C",
    githubLink: "https://github.com/amarwade/Projet-Kassu-Resto-",
  },
  {
    id: 5,
    title: "Sudoku",
    context: "Application console",
    summary:
      "Génération de grilles, saisie interactive et vérification de la validité des solutions.",
    tech: "C",
    githubLink: "https://github.com/mame-diarr/Projet_Sudoku_ING1",
  },
];

// Ordre d'affichage (identifiants de l'API), du projet le plus représentatif au
// moins prioritaire. Les projets absents de cette liste sont affichés à la fin.
const projectOrder = [2, 7, 1, 8, 4, 3, 6, 5];

const rank = ({ id }) => {
  const position = projectOrder.indexOf(id);
  return position === -1 ? projectOrder.length : position;
};

export const sortProjects = (projects) =>
  [...projects].sort((a, b) => rank(a) - rank(b));

const localById = new Map(fallbackProjects.map((project) => [project.id, project]));

// L'API décide quels projets existent ; pour ceux que l'on connaît localement,
// le contenu éditorial local remplace ses champs. Un projet inconnu garde sa
// description d'API comme résumé et rejoint les autres projets.
export const mergeProjects = (apiProjects) =>
  sortProjects(
    apiProjects.map((project) => {
      const local = localById.get(project.id);
      if (local) return { ...project, ...local };
      return { ...project, featured: false, summary: project.summary || project.description };
    })
  );

export const splitTech = (tech) =>
  tech ? tech.split(",").map((item) => item.trim()).filter(Boolean) : [];
