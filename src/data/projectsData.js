// Copie locale des projets de l'API : affichée immédiatement, puis remplacée par
// la réponse de l'API. Le site reste ainsi complet si le backend est en veille.
export const fallbackProjects = [
  {
    id: 2,
    title: "Projet blog de contenu sécurisé",
    description: "Application de blog communautaire permettant la publication d'articles, la gestion de commentaires et l'administration des rôles utilisateurs. Sécurisée via OAuth2/Keycloak pour garantir l'authentification et le contrôle d'accès. Conçue avec une architecture MVC côté backend (Spring Boot) et MVP côté interface Vaadin responsive",
    tech: "Java, Spring Boot, Vaadin, MySQL, Keycloak, OAuth2, Spring Security, REST API, CompletableFuture",
    githubLink: "https://github.com/amarwade/projet-blog-fin-d-etude"
  },
  {
    id: 7,
    title: "Gestion des emprunts d'ordinateurs",
    description: "Application web de gestion des prêts d'ordinateurs développée en équipe Scrum de cinq personnes. J'ai développé le backend Node.js / Express, migré la persistance d'un fichier CSV vers SQLite avec des migrations versionnées, sécurisé l'authentification (mots de passe hachés avec bcrypt, sessions par cookie httpOnly / sameSite, limitation du nombre de tentatives) et réalisé l'interface d'administration des prêts. Un workflow GitHub Actions construit l'image Docker et vérifie le démarrage de l'application.",
    tech: "Node.js, Express, SQLite, bcrypt, Docker, GitHub Actions, Scrum",
    githubLink: "https://github.com/amarwade/Gestion_emprunt"
  },
  {
    id: 1,
    title: "Portfolio personnel full stack",
    description: "Portfolio web full stack conçu et déployé de A à Z pour présenter mes projets, compétences et parcours. Backend développé en Spring Boot (API REST) avec une base de données PostgreSQL hébergée sur Neon. Frontend développé en React et déployé sur Vercel. Backend déployé sur Render. Ce projet illustre ma capacité à concevoir une architecture full stack moderne, à gérer le déploiement cloud multi-services et à maintenir une séparation claire entre frontend et backend via une API REST.",
    tech: "Spring Boot, React, PostgreSQL, REST API, Neon, Render, Vercel, Git",
    githubLink: "https://github.com/amarwade/portfolio-frontend"
  },
  {
    id: 8,
    title: "Supervision d'une unité de production",
    description: "Interface graphique de supervision d'une unité de production de jus, développée en Python avec pygame, qui communique en Modbus TCP. J'ai construit la table d'échanges et écrit les algorithmes de supervision.",
    tech: "Python, pygame, Modbus TCP",
    githubLink: "https://github.com/amarwade/supervision-d-une-unite-de-production"
  },
  {
    id: 4,
    title: "Système de vente de bétail “Daral bi”",
    description: "Plateforme web de mise en relation entre vendeurs et acheteurs de bétail, développée en PHP, JavaScript et MySQL. Le système permet la publication d'annonces d'animaux, la consultation des offres, la gestion des utilisateurs et l'organisation des transactions. Conçu avec une base de données MySQL relationnelle et une interface HTML/CSS/JavaScript responsive, ce projet illustre ma capacité à concevoir une application web métier complète répondant à un besoin concret.",
    tech: "HTML, CSS, JavaScript , PHP, MySQL, Git",
    githubLink: "https://github.com/m0hameddiagne/Daral-Bi-Vente-de-betails"
  },
  {
    id: 3,
    title: "Application de gestion de dépenses",
    description: "Application console en Java permettant de gérer, catégoriser et suivre des dépenses personnelles avec persistance des données via File I/O. Conçue selon l'architecture MVC pour séparer les responsabilités et les principes SOLID pour garantir un code maintenable et évolutif. Ce projet m'a permis de maîtriser la structuration d'un projet Java de A à Z, de la logique métier à la gestion des données.",
    tech: "Java, Console, POO, File I/O, Git",
    githubLink: "https://github.com/amarwade/gestion-depenses"
  },
  {
    id: 6,
    title: "Application de gestion de commandes dans un restaurant",
    description: "Application console en C simulant le système de commandes d'un restaurant : enregistrement des clients, ajout et modification de plats commandés, calcul automatique des montants et suivi en temps réel des commandes. Ce projet m'a permis de travailler la logique algorithmique, la structuration des données avec des structures C (struct) et la gestion des entrées/sorties utilisateur.",
    tech: "C, console, Git",
    githubLink: "https://github.com/amarwade/Projet-Kassu-Resto-"
  },
  {
    id: 5,
    title: "Jeu Sudoku",
    description: "Implémentation complète du jeu Sudoku en C avec une interface console interactive. Le projet intègre la génération de grilles, la saisie utilisateur, la vérification en temps réel de la validité des solutions et la gestion des erreurs. Ce projet m'a permis d'approfondir les structures de données, la logique algorithmique et la gestion mémoire en C.",
    tech: "C, console, Git",
    githubLink: "https://github.com/mame-diarr/Projet_Sudoku_ING1"
  }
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
