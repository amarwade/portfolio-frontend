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
// - media        : captures (public/projects/…), la première est affichée en grand ;
//                  chaque image a une miniature « -thumb.webp » à côté
// - frame        : cadre des captures, « browser » (par défaut) ou « window »
export const fallbackProjects = [
  {
    id: 2,
    featured: true,
    title: "Blog communautaire sécurisé",
    context: "Projet de fin de DUT (2025)",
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
    media: [
      {
        src: "/projects/blog/accueil.webp",
        alt: "Page d'accueil du blog avec la grille des articles récents, utilisateur connecté",
        caption: "Accueil, après connexion via Keycloak",
      },
      {
        src: "/projects/blog/article.webp",
        alt: "Page d'un article avec le formulaire de commentaire et des réponses imbriquées",
        caption: "Article et commentaires imbriqués",
      },
      {
        src: "/projects/blog/admin-utilisateurs.webp",
        alt: "Écran d'administration listant les comptes Keycloak avec les actions modifier et supprimer",
        caption: "Gestion des comptes via l'API d'administration Keycloak",
      },
      {
        src: "/projects/blog/admin-tableau-de-bord.webp",
        alt: "Tableau de bord administrateur : nombre d'utilisateurs, d'articles, de commentaires et de messages",
        caption: "Tableau de bord, réservé au rôle ADMIN",
      },
    ],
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
    media: [
      {
        src: "/projects/eduloan/espace-etudiant.webp",
        alt: "Espace étudiant : suivi de la demande en cours en trois étapes et catalogue des PC disponibles présentés comme des étiquettes d'inventaire",
        caption: "Espace étudiant : suivi de la demande et PC disponibles",
      },
      {
        src: "/projects/eduloan/admin-statistiques.webp",
        alt: "Statistiques d'administration : état du parc PC par PC, chiffres clés, demandes par mois et PC les plus demandés",
        caption: "Administration : statistiques du parc et des demandes",
      },
      {
        src: "/projects/eduloan/admin-demandes.webp",
        alt: "Tableau des demandes de prêt avec filtre par statut et actions accepter et refuser",
        caption: "Administration : traitement des demandes de prêt",
      },
      {
        src: "/projects/eduloan/accueil.webp",
        alt: "Page d'accueil d'EduLoan avec le parc de PC en temps réel",
        caption: "Page d'accueil",
      },
    ],
  },
  {
    id: 1,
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
    featured: true,
    title: "Supervision d'une unité de production",
    context: "Informatique industrielle · Réseaux industriels",
    summary:
      "Interface de supervision d'une unité de production de jus qui communique en Modbus TCP. J'ai construit la table d'échanges et écrit les algorithmes de supervision.",
    highlights: [
      "Interface opérateur temps réel : phases du procédé, pompes, niveau de cuve et variables Modbus",
      "Commandes opérateur avec retour immédiat : démarrage, arrêt d'urgence, reset et réglage des débits",
      "Sept alarmes, dont une temporelle, horodatées et acquittées par l'opérateur, avec journal des événements",
      "Accès Modbus sérialisé entre le thread de lecture et l'interface, lectures groupées en trois requêtes",
      "59 tests pytest contre un serveur Modbus local, exécutés par GitHub Actions",
    ],
    architecture: ["Interface opérateur · Pygame", "État · alarmes · historique", "Client Modbus TCP", "Automate simulé"],
    addons: ["pytest", "GitHub Actions", "Export CSV"],
    tech: "Python, pygame, Modbus TCP, pyModbusTCP, pytest, GitHub Actions",
    githubLink: "https://github.com/amarwade/supervision-d-une-unite-de-production",
    frame: "window",
    media: [
      {
        src: "/projects/supervision/remplissage.webp",
        alt: "Écran de supervision en phase de remplissage : pompes P1 et P2 actives, cuve à 52 %, variables Modbus et aucune alarme",
        caption: "Phase de remplissage, cuve à 52 %",
      },
      {
        src: "/projects/supervision/arret-urgence.webp",
        alt: "Écran de supervision après un arrêt d'urgence : alarme horodatée à acquitter, journal des événements et confirmation de la commande envoyée",
        caption: "Arrêt d'urgence : alarme à acquitter et journal",
      },
      {
        src: "/projects/supervision/embouteillage.webp",
        alt: "Écran de supervision en phase d'embouteillage : pompe de sortie P3 active, cuve à 94 %",
        caption: "Phase d'embouteillage",
      },
      {
        src: "/projects/supervision/automate.webp",
        alt: "Vue de l'automate simulé : serveur Modbus TCP, cuve de mélange et table des variables",
        caption: "Automate simulé côté serveur Modbus",
      },
    ],
  },
  {
    id: 4,
    featured: true,
    title: "Daral bi, vente de bétail",
    context: "Projet d'équipe, repris et réécrit",
    summary:
      "Une place de marché où les éleveurs du Sénégal publient leurs moutons, chèvres et bovins, et où les acheteurs réservent en ligne. Parti d'un projet d'équipe, j'ai réécrit l'application en gardant l'historique Git du groupe.",
    highlights: [
      "Formulaires protégés par jeton CSRF, politique CSP stricte, mots de passe hachés et limitation des tentatives de connexion",
      "Photos vérifiées à l'envoi (type réel du fichier, dimensions) et renommées aléatoirement",
      "Réservation d'une bête dans une transaction SQL verrouillée, pour qu'elle ne soit jamais vendue deux fois",
      "Espace vendeur (annonces, commandes reçues, suivi de livraison) et administration avec statistiques",
      "Code organisé entre public/ (pages servies) et src/ (code partagé), 48 tests de bout en bout exécutés par GitHub Actions",
    ],
    architecture: ["Pages PHP · public/", "Code partagé · src/", "MySQL"],
    addons: ["CSRF · CSP", "Tests de bout en bout", "GitHub Actions"],
    tech: "PHP, MySQL, JavaScript, HTML, CSS, GitHub Actions",
    githubLink: "https://github.com/amarwade/Daral-Bi-vente-de-betails",
    media: [
      {
        src: "/projects/daral-bi/accueil.webp",
        alt: "Page d'accueil de Daral bi : recherche par espèce et région, compteurs de bêtes en vente, d'éleveurs et de régions, catégories moutons, chèvres et bovins",
        caption: "Accueil et recherche",
      },
      {
        src: "/projects/daral-bi/annonces.webp",
        alt: "Liste des annonces avec filtres par espèce, race, région et prix, et cartes affichant le prix de chaque bête",
        caption: "Annonces filtrables",
      },
      {
        src: "/projects/daral-bi/espace-vendeur.webp",
        alt: "Espace vendeur : chiffres clés, onglet des commandes reçues avec l'acheteur, l'adresse de livraison, le mode de paiement et le changement d'état",
        caption: "Espace vendeur : commandes reçues",
      },
      {
        src: "/projects/daral-bi/administration.webp",
        alt: "Administration : statistiques des annonces, des commandes et des utilisateurs",
        caption: "Administration et statistiques",
      },
    ],
  },
  {
    id: 3,
    title: "Gestion de dépenses",
    context: "Application console",
    summary:
      "Suivi et catégorisation des dépenses personnelles, structuré en MVC selon les principes SOLID, avec persistance sur fichiers.",
    tech: "Java, POO, File I/O",
    githubLink: "https://github.com/amarwade/Application-de-gestion-des-depenses-en-console",
  },
  {
    id: 6,
    title: "Commandes de restaurant",
    context: "Application console",
    summary:
      "Prise de commande dans un restaurant : carte avec les prix, choix de plusieurs plats, bilan de la commande et estimation du temps d'attente.",
    tech: "C",
    githubLink: "https://github.com/amarwade/Projet-Kassu-Resto-",
  },
  {
    id: 5,
    title: "Sudoku",
    context: "Application console · projet d'équipe",
    summary:
      "Génération de grilles, saisie interactive et vérification de la validité des solutions.",
    tech: "C",
    githubLink: "https://github.com/amarwade/Projet_Sudoku_ING1",
  },
];

// Ordre d'affichage (identifiants de l'API), du projet le plus représentatif au
// moins prioritaire. Les projets absents de cette liste sont affichés à la fin.
const projectOrder = [2, 7, 8, 1, 4, 3, 6, 5];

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
