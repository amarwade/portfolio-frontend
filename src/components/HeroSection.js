import { useState } from "react";
import { IconAtom, IconLaptop, IconTool } from "./Icons";
import HeroScene from "./HeroScene";

function initialsFromName(name) {
  if (!name || typeof name !== "string") return "?";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function HeroSection({ profile }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const showPhoto = Boolean(profile.heroImage) && !photoFailed;
  const initials = initialsFromName(profile.name);
  const nameParts = profile.name.trim().split(/\s+/);

  const handleSmoothScroll = (event, targetId) => {
    event.preventDefault();
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="about"
      className="section hero enhanced"
      aria-labelledby="hero-heading"
    >
      <div className="hero__grid">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="badge-pulse" aria-hidden="true" />
            {profile.eyebrow ?? "Portfolio"}
          </div>

          <p className="hero__overline">Portfolio · Développement logiciel</p>
          <h1 className="hero__subtitle" id="hero-heading">
            {nameParts.length > 1 ? (
              <>
                {nameParts[0]} <span>{nameParts.slice(1).join(" ")}</span>
              </>
            ) : (
              profile.name
            )}
          </h1>

          {profile.heroTagline ? (
            <p className="hero-tagline">{profile.heroTagline}</p>
          ) : null}

          <p className="hero__description">{profile.pitch}</p>

          <div className="hero__actions">
            <button
              className="button primary enhanced"
              type="button"
              onClick={(event) => handleSmoothScroll(event, "projects")}
            >
              <span className="button-content">
                <span className="button-text">Découvrir mes projets</span>
                <svg
                  className="button-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </button>
            <a className="button secondary enhanced" href="#contact">
              Me contacter
            </a>
            <a className="button secondary enhanced" href={profile.cvUrl} download>
              Télécharger mon CV
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-dot" aria-hidden="true" />
            <span>{profile.location}</span>
            <span className="hero__meta-divider" aria-hidden="true" />
            <span>Disponible pour un stage en 2027</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-orbit" aria-hidden="true" />
          <HeroScene />

          <div className="hero__visual-effects" aria-hidden="true">
            <div className="floating-card card-1">
              <span className="card-icon"><IconLaptop size={18} /></span>
              <span>Java</span>
            </div>
            <div className="floating-card card-2">
              <span className="card-icon"><IconAtom size={18} /></span>
              <span>React</span>
            </div>
            <div className="floating-card card-3">
              <span className="card-icon"><IconTool size={18} /></span>
              <span>Spring</span>
            </div>
          </div>

          <div className="hero-photo-container">
            <div className="hero-photo-glow" aria-hidden="true" />
            <figure className="hero-photo">
              {showPhoto ? (
                <img
                  src={profile.heroImage}
                  alt={profile.heroImageAlt || profile.name}
                  width={400}
                  height={500}
                  loading="eager"
                  decoding="async"
                  className="hero-photo__img"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="hero-photo__fallback" aria-hidden="true">
                  {initials}
                </div>
              )}
            </figure>
          </div>
          <p className="hero-photo-caption">
            Je transforme des idées en solutions web utiles, solides et
            inspirantes.
          </p>
        </div>
      </div>
      <a
        className="hero__scroll-cue"
        href="#experience"
        aria-label="Défiler vers mes expériences"
      >
        <span aria-hidden="true" />
      </a>
    </section>
  );
}

export default HeroSection;
