import { useCallback, useEffect, useRef, useState } from "react";

const assetUrl = (src) => `${process.env.PUBLIC_URL || ""}${src}`;
const thumbUrl = (src) => assetUrl(src.replace(/\.webp$/, "-thumb.webp"));

const IconExpand = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 3h6v6" />
    <path d="M9 21H3v-6" />
    <path d="M21 3l-7 7" />
    <path d="M3 21l7-7" />
  </svg>
);

const IconChevron = ({ direction }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
  </svg>
);

const IconClose = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

// Visionneuse plein écran. <dialog> gère le focus, la touche Échap et l'inertie
// du reste de la page ; les flèches du clavier font défiler les captures.
function Lightbox({ title, media, index, onIndexChange, onClose }) {
  const dialogRef = useRef(null);
  const count = media.length;
  const item = media[index];

  const go = useCallback(
    (step) => onIndexChange((index + step + count) % count),
    [index, count, onIndexChange]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === "function" && !dialog.open) {
      dialog.showModal();
    }
    document.body.classList.add("lightbox-open");
    return () => document.body.classList.remove("lightbox-open");
  }, []);

  const handleKeyDown = (event) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={`Captures d'écran : ${title}`}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__inner">
        <div className="lightbox__bar">
          <p className="lightbox__title">
            {title}
            <span className="lightbox__count">
              {index + 1} / {count}
            </span>
          </p>
          <button type="button" className="lightbox__close" onClick={onClose} aria-label="Fermer la visionneuse">
            <IconClose />
          </button>
        </div>

        <figure className="lightbox__figure">
          <img src={assetUrl(item.src)} alt={item.alt} />
          <figcaption>{item.caption}</figcaption>
        </figure>

        {count > 1 && (
          <>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={() => go(-1)}
              aria-label="Capture précédente"
            >
              <IconChevron direction="left" />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={() => go(1)}
              aria-label="Capture suivante"
            >
              <IconChevron direction="right" />
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}

// Capture principale dans un cadre de fenêtre, miniatures pour changer de vue,
// clic sur la capture pour l'ouvrir en grand.
function ProjectGallery({ title, media, frame = "browser" }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!media || media.length === 0) return null;

  const current = media[active];

  return (
    <div className="gallery">
      <div className={`gallery__frame gallery__frame--${frame}`}>
        <div className="gallery__chrome" aria-hidden="true">
          <span className="gallery__dots">
            <span />
            <span />
            <span />
          </span>
          <span className="gallery__address">{current.caption}</span>
        </div>
        <button
          type="button"
          className="gallery__main"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Agrandir la capture : ${current.caption}`}
        >
          <img
            src={assetUrl(current.src)}
            alt={current.alt}
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <span className="gallery__zoom" aria-hidden="true">
            <IconExpand />
          </span>
        </button>
      </div>

      {media.length > 1 && (
        <ul className="gallery__thumbs" aria-label={`Autres captures de ${title}`}>
          {media.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                className="gallery__thumb"
                aria-pressed={index === active}
                aria-label={`Afficher : ${item.caption}`}
                onClick={() => setActive(index)}
              >
                <img src={thumbUrl(item.src)} alt="" width="480" height="300" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {lightboxOpen && (
        <Lightbox
          title={title}
          media={media}
          index={active}
          onIndexChange={setActive}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

export default ProjectGallery;
