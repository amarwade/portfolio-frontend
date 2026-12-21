import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import ProjectCard from "./ProjectCard";
import { fallbackProjects, sortProjects } from "../data/projectsData";
import SectionHeading from "./SectionHeading";

function ProjectsSection() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;

    getProjects()
      .then(({ data }) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setProjects(sortProjects(data));
        }
      })
      .catch(() => {
        // API indisponible : la copie locale des projets reste affichée.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = projects.filter(project => {
    if (filter === "all") return true;
    const techList = project.tech
      ? project.tech.split(',').map(t => t.trim().toLowerCase()).filter(Boolean)
      : [];
    return techList.includes(filter.toLowerCase());
  });

  const mainFilters = ["Java", "Spring Boot", "JavaScript", "PHP", "React", "C"];

  const uniqueTechnologies = [...new Set(
    projects.flatMap(p =>
      p.tech
        ? p.tech
            .split(',')
            .map(t => {
              const trimmed = t.trim();
              // Normalize console/Console case
              if (trimmed.toLowerCase() === 'console') {
                return 'Console';
              }
              return trimmed;
            })
            .filter(Boolean)
        : []
    )
  )]
    .sort()
    .filter(tech => mainFilters.includes(tech));

  return (
    <section id="projects" className="section section-cv reveal-on-scroll projects-enhanced">
      <SectionHeading
        eyebrow="Réalisations sélectionnées"
        title="Projets"
        description="Des applications conçues pour répondre à des besoins concrets, du développement web full stack aux projets logiciels."
        className="projects-header"
      />

      <div className="projects-filter" role="group" aria-label="Filtrer les projets par technologie">
        <button 
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
        >
          Tous
        </button>
        {uniqueTechnologies.map(tech => (
          <button 
            key={tech}
            className={`filter-btn ${filter === tech.toLowerCase() ? "active" : ""}`}
            onClick={() => setFilter(tech.toLowerCase())}
            aria-pressed={filter === tech.toLowerCase()}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="project-grid enhanced">
        {filteredProjects.map((project, index) => (
          <div 
            key={project.id} 
            className="project-wrapper"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="no-results">
          <p>Aucun projet trouvé pour le filtre "{filter}"</p>
          <button onClick={() => setFilter("all")} className="reset-filter">
            Réinitialiser le filtre
          </button>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
