import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import ProjectCard, { ProjectListItem } from "./ProjectCard";
import { fallbackProjects, mergeProjects } from "../data/projectsData";
import SectionHeading from "./SectionHeading";

function ProjectsSection() {
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    let cancelled = false;

    getProjects()
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setProjects(mergeProjects(data));
        }
      })
      .catch(() => {
        // API indisponible : la copie locale des projets reste affichée.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section section-cv reveal-on-scroll projects-enhanced">
      <SectionHeading
        eyebrow="Réalisations"
        title="Projets"
        description="Mes projets principaux en détail, captures à l'appui, du besoin à l'architecture, puis le reste de mes réalisations. Cliquez sur une capture pour l'agrandir ; chaque projet renvoie à son code source."
        className="projects-header"
      />

      {featured.length > 0 && (
        <div className="case-studies">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}

      {others.length > 0 && (
        <div className="other-projects">
          <h3 className="other-projects__title">Autres projets</h3>
          <ul className="other-projects__list">
            {others.map((project) => (
              <ProjectListItem key={project.id} project={project} />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
