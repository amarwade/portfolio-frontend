import {
  IconAtom,
  IconDatabase,
  IconLaptop,
  IconRocket,
  IconSettings,
  IconTool,
} from "./Icons";
import SectionHeading from "./SectionHeading";

const categoryIcons = {
  backend: IconRocket,
  frontend: IconLaptop,
  ai: IconAtom,
  databases: IconDatabase,
  security: IconSettings,
  devops: IconTool,
};

function SkillsSection({ mainSkills, otherSkills }) {
  return (
    <section id="skills" className="section section-cv reveal-on-scroll">
      <SectionHeading
        eyebrow="Mon expertise"
        title="Compétences techniques"
        description="Technologies et outils pratiqués en formation, en stage et en projet"
        className="skills-heading"
      />

      <h3 className="skills-group-title">Compétences principales</h3>
      <div className="skills-grid-modern">
        {mainSkills.map(({ id, title, items }) => {
          const IconComponent = categoryIcons[id] || IconSettings;

          return (
            <div key={id} className="skill-category-modern">
              <div className="skill-category-header-modern">
                <div className="skill-icon-modern">
                  <IconComponent size={22} />
                </div>
                <h4 className="skill-category-title-modern">{title}</h4>
              </div>
              <ul className="skill-tags-container">
                {items.map((skill) => (
                  <li key={skill} className="skill-tag skill-tag--main">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <h3 className="skills-group-title skills-group-title--other">
        Autres technologies pratiquées
      </h3>
      <dl className="other-skills">
        {otherSkills.map(({ id, title, items }) => (
          <div key={id} className="other-skills__row">
            <dt>{title}</dt>
            <dd>{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default SkillsSection;
