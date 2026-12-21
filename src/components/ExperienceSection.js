import { useState } from "react";
import { IconBuilding } from './Icons';
import SectionHeading from "./SectionHeading";

function OrganizationLogo({ logo }) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div className="experience-icon">
        <IconBuilding size={24} />
      </div>
    );
  }

  return (
    <div className="experience-logo">
      <img
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function ExperienceSection({ items }) {
  return (
    <section id="experience" className="section section-cv reveal-on-scroll">
      <SectionHeading
        eyebrow="Mon parcours"
        title="Expériences"
      />
      <div className="experience-grid">
        {items.map((entry, index) => (
          <div key={entry.id} className="experience-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="experience-header">
              <OrganizationLogo logo={entry.logo} />
              <div className="experience-period">{entry.period}</div>
            </div>
            <div className="experience-content">
              <h3 className="experience-title">{entry.title}</h3>
              {entry.organization && (
                <p className="experience-company">{entry.organization}</p>
              )}
              {entry.highlights?.length > 0 && (
                <ul className="experience-highlights">
                  {entry.highlights.map((highlight, idx) => (
                    <li key={idx} className="highlight-item">
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
