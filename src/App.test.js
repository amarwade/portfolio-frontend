import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import ContactSection from "./components/ContactSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import { mainSkills, otherSkills } from "./data/portfolioData";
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
  expect(screen.getByRole("heading", { name: /Compétences techniques/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^Projets$/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /Contacts/i })).toBeInTheDocument();
  expect(screen.getByText("Français")).toBeInTheDocument();
  expect(screen.getByText("Anglais (TOEIC 735)")).toBeInTheDocument();
  expect(screen.getByText("Wolof")).toBeInTheDocument();
  expect(screen.getByText(/stage d’assistant ingénieur de 8 semaines/i)).toBeInTheDocument();
  expect(screen.getByText(/Juin – juillet 2025/)).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Logo TouchPoint by InTouch" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "Logo de FACE Côte d’Opale" })).toBeInTheDocument();
  expect(screen.getByText(/Machine Learning A-Z/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/amar-wade-dev"
  );
});

test("separates main skills from other technologies", () => {
  render(<SkillsSection mainSkills={mainSkills} otherSkills={otherSkills} />);

  expect(screen.getByRole("heading", { name: "Compétences principales" })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Autres technologies pratiquées" })
  ).toBeInTheDocument();

  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual(
    mainSkills.flatMap(({ items }) => items)
  );
  otherSkills.forEach(({ title, items }) => {
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(items.join(" · "))).toBeInTheDocument();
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

test("shows featured case studies first, then the other projects", async () => {
  getProjects.mockRejectedValue(new Error("API unavailable"));

  render(<ProjectsSection />);
  await waitFor(() => expect(getProjects).toHaveBeenCalledTimes(1));

  const featured = fallbackProjects.filter((project) => project.featured);
  const others = fallbackProjects.filter((project) => !project.featured);

  expect(
    screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)
  ).toEqual([...featured.map(({ title }) => title), "Autres projets"]);
  expect(
    screen.getAllByRole("heading", { level: 4 }).map((heading) => heading.textContent)
  ).toEqual(others.map(({ title }) => title));

  expect(screen.getByText(featured[0].highlights[0])).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: `Voir le code source de ${featured[0].title} sur GitHub` })
  ).toHaveAttribute("href", featured[0].githubLink);
});

test("shows each featured project's screenshots and opens them in a viewer", async () => {
  getProjects.mockRejectedValue(new Error("API unavailable"));

  render(<ProjectsSection />);
  await waitFor(() => expect(getProjects).toHaveBeenCalledTimes(1));

  const blog = fallbackProjects.find(({ id }) => id === 2);
  const [first, second] = blog.media;

  expect(screen.getByRole("img", { name: first.alt })).toBeInTheDocument();

  const thumbs = screen.getByRole("list", { name: `Autres captures de ${blog.title}` });
  const secondThumb = within(thumbs).getByRole("button", { name: `Afficher : ${second.caption}` });
  await userEvent.click(secondThumb);

  expect(secondThumb).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("img", { name: second.alt })).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: `Agrandir la capture : ${second.caption}` }));
  const viewer = screen.getByLabelText(`Captures d'écran : ${blog.title}`);
  expect(within(viewer).getByText(`2 / ${blog.media.length}`)).toBeInTheDocument();

  await userEvent.click(within(viewer).getByRole("button", { hidden: true, name: "Capture suivante" }));
  expect(within(viewer).getByText(blog.media[2].caption)).toBeInTheDocument();

  await userEvent.click(within(viewer).getByRole("button", { hidden: true, name: "Fermer la visionneuse" }));
  expect(screen.queryByLabelText(`Captures d'écran : ${blog.title}`)).not.toBeInTheDocument();
});

test("keeps the local projects when the API is unavailable", async () => {
  getProjects.mockRejectedValue(new Error("API unavailable"));

  render(<ProjectsSection />);
  await waitFor(() => expect(getProjects).toHaveBeenCalledTimes(1));

  fallbackProjects.forEach(({ title }) => {
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  });
});

test("uses the API to list projects, with local content for known ones", async () => {
  getProjects.mockResolvedValue({
    data: [
      { id: 99, title: "Nouveau projet", description: "Décrit par l'API", tech: "Java" },
      { id: 3, title: "Dépenses (API)", description: "", tech: "Java" },
      { id: 2, title: "Blog (API)", description: "", tech: "Java" },
    ],
  });

  render(<ProjectsSection />);
  await screen.findByText("Nouveau projet");

  const blog = fallbackProjects.find(({ id }) => id === 2);
  const expenses = fallbackProjects.find(({ id }) => id === 3);

  expect(
    screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent)
  ).toEqual([blog.title, "Autres projets"]);
  expect(
    screen.getAllByRole("heading", { level: 4 }).map((heading) => heading.textContent)
  ).toEqual([expenses.title, "Nouveau projet"]);
  expect(screen.getByText("Décrit par l'API")).toBeInTheDocument();
  expect(screen.queryByText("Portfolio full stack")).not.toBeInTheDocument();
});
