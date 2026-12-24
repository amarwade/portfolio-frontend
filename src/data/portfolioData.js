export const profileData = {
  name: "Amar WADE",
  title: "Élève-ingénieur en informatique — Stage assistant ingénieur",
  pitch:
    "Élève-ingénieur en informatique en 2ᵉ année à l’EILCO, je recherche un stage d’assistant ingénieur de 8 semaines entre début juin et fin août 2027. Je conçois des applications web sécurisées en Java et Spring Boot, du backend au déploiement cloud avec Docker et CI/CD. J’ai déjà travaillé en entreprise dans une équipe Agile Scrum et mène des projets concrets en équipe et en autonomie.",
  heroTagline: "Java & Spring Boot · Applications web sécurisées · Cloud & CI/CD",
  heroImage: "/photo-profil.png",
  heroImageAlt: "Amar WADE — développeur Java et applications web",
  heroTags: ["Java", "Spring Boot"],
  availability: {
    status: "Disponible · Stage juin–août 2027",
    position: "Stage assistant ingénieur",
    period: "8 semaines · juin → août 2027",
  },
  role: "Élève-ingénieur en informatique · EILCO",
  location: "Calais, France",
  email: "amarwade927@gmail.com",
  phone: "+33 7 45 65 12 33",
  github: "https://github.com/amarwade",
  linkedin: "https://www.linkedin.com/in/amar-wade-dev",
  cvUrl: "cv-amar-wade.pdf",
  languagesLine: "Français · Wolof · Anglais (TOEIC 735)",
  drivingLicense: "Permis B",
};

export const formationData = [
  {
    id: "eilco-engineering-cycle",
    period: "2025 – 2028",
    title: "Cycle ingénieur en informatique (2ᵉ année en cours)",
    institution: "École d’Ingénieurs du Littoral Côte d’Opale (EILCO), Calais",
    detail: "Diplôme prévu en 2028",
  },
  {
    id: "dut",
    period: "2023 – 2025",
    title: "Diplôme Universitaire de Technologie (DUT) en Informatique",
    institution: "École Supérieure Polytechnique (ESP) — Dakar, Sénégal",
    detail: "Mention Bien",
  },
  {
    id: "bac",
    period: "2022 – 2023",
    title: "Baccalauréat scientifique (S2)",
    institution: "Lycée de Mbacké, Sénégal",
    detail: "Mention Bien",
  },
];

export const certificationData = [
  {
    id: "machine-learning-az",
    name: "Machine Learning A-Z — ML, DL, AI with AWS, Python & R",
    provider: "Udemy",
    date: "en cours",
  },
  {
    id: "cyber-unodc",
    name: "Cybercriminalité",
    provider: "UNODC — Nations Unies",
    date: "2026",
  },
  {
    id: "java-udemy",
    name: "Java Masterclass",
    provider: "Udemy",
  },
  {
    id: "huawei-dcnt",
    name: "Data Communication & Network Technology",
    provider: "Huawei Talent Online",
    date: "2024",
  },
];

export const experienceData = [
  {
    id: "intouch",
    period: "Juin – juillet 2025 · Stage de 2 mois",
    title: "Développeur d’application web",
    organization: "InTouch Group — Sénégal",
    logo: { src: "/logos/intouch.png", alt: "Logo TouchPoint by InTouch", width: 474, height: 474 },
    highlights: [
      "Analyse des besoins des équipes métiers et développement d’une application web sécurisée avec Spring Boot et Vaadin",
      "Mise en place de l’authentification et de la gestion des accès avec Spring Security et Keycloak (OAuth2)",
      "Conception de la base MySQL, optimisation des requêtes SQL et développement et test d’API REST avec Postman",
      "Travail en Agile Scrum avec Git/GitHub et Maven ; correction des anomalies relevées lors des tests",
    ],
  },
  {
    id: "face-cote-opale",
    period: "Janvier – juin 2026",
    title: "Responsable terrain — Projet solidaire",
    organization: "FACE Côte d’Opale — Calais",
    logo: { src: "/logos/face.png", alt: "Logo de FACE Côte d’Opale", width: 800, height: 464 },
    highlights: [
      "Pilotage, en groupe de trois étudiants, d’une action de sensibilisation aux programmes « Tissons du lien » et « Sénior Move » auprès des seniors isolés du Calaisis",
      "Organisation de deux sorties terrain : distribution de flyers, questionnaires et échanges avec plusieurs dizaines de seniors",
      "Livraison d’un cahier des charges, d’un plan d’action en quatre phases et 23 actions, d’un planning TeamGantt et de comptes rendus au tuteur",
    ],
  },
];

// Compétences maîtrisées : chacune doit pouvoir être défendue en entretien.
export const mainSkills = [
  {
    id: "backend",
    title: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "API REST"
    ]
  },
  {
    id: "frontend",
    title: "Frontend",
    items: [
      "React",
      "JavaScript",
      "HTML / CSS",
      "Vaadin Flow"
    ]
  },
  {
    id: "ai",
    title: "Python & IA",
    items: [
      "Python",
      "Machine Learning (bases)"
    ]
  },
  {
    id: "databases",
    title: "Bases de données",
    items: [
      "MySQL",
      "PostgreSQL"
    ]
  },
  {
    id: "security",
    title: "Sécurité",
    items: [
      "Spring Security",
      "OAuth2 / Keycloak"
    ]
  },
  {
    id: "devops",
    title: "DevOps & méthodes",
    items: [
      "Docker",
      "GitHub Actions",
      "Git / GitHub",
      "Agile / Scrum"
    ]
  }
];

// Technologies déjà pratiquées, présentées de façon plus discrète.
export const otherSkills = [
  {
    id: "other-development",
    title: "Développement",
    items: [
      "Node.js",
      "Express",
      "PHP",
      "C",
      "TypeScript",
      "JPA / Hibernate",
      "OpenAPI / Swagger",
      "Tailwind CSS",
      "JavaFX"
    ]
  },
  {
    id: "other-data-security",
    title: "Données & sécurité",
    items: [
      "SQLite",
      "Oracle / PL/SQL",
      "MongoDB",
      "Redis (cache)",
      "Modélisation relationnelle",
      "JWT",
      "OWASP Top 10",
      "bcrypt",
      "Sessions sécurisées",
      "Rate limiting"
    ]
  },
  {
    id: "other-architecture",
    title: "Architecture",
    items: [
      "MVC",
      "MVP",
      "SOLID",
      "Design patterns",
      "Clean Architecture",
      "UML"
    ]
  },
  {
    id: "other-tools",
    title: "Tests, outils & systèmes",
    items: [
      "JUnit 5",
      "Mockito",
      "Spring Boot Test",
      "Postman / Newman",
      "Maven",
      "GitLab CI",
      "Jira",
      "Linux (Ubuntu)",
      "Bash",
      "SSH",
      "Nginx",
      "TCP/IP"
    ]
  },
  {
    id: "other-basics",
    title: "Notions",
    items: [
      "Angular",
      "AWS / Azure",
      "MATLAB",
      "VHDL",
      "Arduino",
      "Modbus TCP"
    ]
  }
];
