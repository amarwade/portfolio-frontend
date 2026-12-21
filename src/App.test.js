import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import ContactSection from "./components/ContactSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import { skillsByCategory } from "./data/portfolioData";
import { fallbackProjects } from "./data/projectsData";
import { getProjects } from "./services/projectService";
import { sendContactMessage } from "./services/contactService";

jest.mock("./services/projectService", () => ({
  getProjects: jest.fn(),
}));

jest.mock("./services/contactService", () => ({
  sendContactMessage: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
  getProjects.mockResolvedValue({ data: [] });
  sendContactMessage.mockResolvedValue({});
});

test("renders portfolio sections", async () => {
  render(<App />);

  expect(await screen.findByRole("heading", { level: 1, name: /Amar WADE/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^Formations$/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Certifications/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Expériences/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Compétences/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Projets/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Contacts/i })).toBeInTheDocument();
  expect(screen.getByText("Français")).toBeInTheDocument();
  expect(screen.getByText("Anglais")).toBeInTheDocument();
  expect(screen.getByText("Wolof")).toBeInTheDocument();
  expect(screen.getByText(/stage assistant ingénieur de 8 semaines/i)).toBeInTheDocument();
  expect(screen.getByText(/Juin – juillet 2025/)).toBeInTheDocument();
  expect(screen.getByText(/Machine Learning A-Z/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/amar-wade-dev"
  );
});

test("renders the added skills and matching calculated category counts", () => {
  render(<SkillsSection categories={skillsByCategory} />);

  const additionsByCategory = {
    Backend: { count: 10, skills: ["Node.js", "Express"] },
    Frontend: { count: 8, skills: ["JavaFX"] },
    "Bases de données": { count: 9, skills: ["SQLite", "MongoDB"] },
    Sécurité: {
      count: 6,
      skills: [
        "bcrypt",
        "Sessions sécurisées (cookies httpOnly / sameSite)",
        "Rate limiting",
      ],
    },
    "Systèmes & réseaux": {
      count: 6,
      skills: ["Modbus TCP", "TCP/IP"],
    },
    "Outils & méthodes": {
      count: 10,
      skills: ["TeamGantt", "Documentation technique"],
    },
    "Systèmes embarqués": { count: 2, skills: ["C (Arduino)", "VHDL"] },
    "Calcul, signal et IA": {
      count: 2,
      skills: ["MATLAB", "Machine Learning (en cours)"],
    },
  };

  Object.entries(additionsByCategory).forEach(([category, { count, skills }]) => {
    const categoryData = skillsByCategory.find((item) => item.title === category);
    expect(categoryData.items).toHaveLength(count);
    skills.forEach((skill) => {
      expect(screen.getByText(skill)).toBeInTheDocument();
    });
  });

  const renderedCounts = skillsByCategory.map(({ items }) => String(items.length));
  [...new Set(renderedCounts)].forEach((count) => {
    expect(screen.getAllByText(count)).toHaveLength(
      renderedCounts.filter((renderedCount) => renderedCount === count).length
    );
  });
});

test("validates and submits the contact form", async () => {
  render(<ContactSection />);

  await userEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));

  expect(screen.getByText(/Le nom est requis/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Nom complet/i)).toHaveFocus();
  expect(document.getElementById("contact-form")).toHaveAttribute("novalidate");
  expect(screen.getByText(/L'email est requis/i)).toBeInTheDocument();
  expect(screen.getByText(/Le sujet est requis/i)).toBeInTheDocument();
  expect(screen.getByText(/Le message est requis/i)).toBeInTheDocument();

  await userEvent.type(screen.getByLabelText(/Nom complet/i), "Amar Wade");
  await userEvent.type(screen.getByLabelText(/Adresse e-mail/i), "amar@example.com");
  await userEvent.type(screen.getByLabelText(/Sujet/i), "Projet de stage");
  await userEvent.type(screen.getByLabelText(/Message/i), "Bonjour, je souhaite discuter d'un projet.");

  await userEvent.click(screen.getByRole("button", { name: /Envoyer le message/i }));

  await waitFor(() => {
    expect(sendContactMessage).toHaveBeenCalledWith({
      name: "Amar Wade",
      email: "amar@example.com",
      subject: "Projet de stage",
      message: "Bonjour, je souhaite discuter d'un projet.",
    });
  });

  expect(await screen.findByText(/Message envoyé avec succès/i)).toBeInTheDocument();
});

test("loads projects and filters by technology", async () => {
  getProjects.mockResolvedValue({
    data: [
      { id: "proj-1", title: "Projet Java", description: "API Spring Boot", tech: "Java, Spring Boot" },
      { id: "proj-2", title: "Projet React", description: "Frontend React", tech: "React, JavaScript" },
    ],
  });

  render(<ProjectsSection />);

  expect(await screen.findByText(/Projet Java/i)).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: /React/i }));

  await waitFor(() => {
    expect(screen.getByText(/Projet React/i)).toBeInTheDocument();
  });
  expect(screen.queryByText(/Projet Java/i)).not.toBeInTheDocument();
});

test("keeps the local projects when the API is unavailable", async () => {
  getProjects.mockRejectedValue(new Error("API unavailable"));

  render(<ProjectsSection />);
  await waitFor(() => expect(getProjects).toHaveBeenCalledTimes(1));

  fallbackProjects.forEach(({ title }) => {
    expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
  });
});

test("replaces local projects with API projects, most relevant first", async () => {
  getProjects.mockResolvedValue({
    data: [
      { id: 99, title: "Nouveau projet", description: "", tech: "Java" },
      { id: 3, title: "Dépenses", description: "", tech: "Java" },
      { id: 2, title: "Blog", description: "", tech: "Java" },
    ],
  });

  render(<ProjectsSection />);
  await screen.findByText("Nouveau projet");

  expect(
    screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)
  ).toEqual(["Blog", "Dépenses", "Nouveau projet"]);
});
