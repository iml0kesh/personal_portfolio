import { motion as Motion } from "framer-motion";
import { PERSONAL } from "../data/portfolioData";

const EASE = [0.22, 1, 0.36, 1];

const sectionReveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.24, ease: EASE },
};

export function PersonalTab() {
  return (
    <>
      {/* Distinct OOO Header Banner */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <div className="ooo-banner">
          <div className="ooo-header-row">
            <span className="ooo-pill">
              <span className="ooo-dot" aria-hidden="true" />
              OOO
            </span>
            <h2 className="ooo-heading">{PERSONAL.heading}</h2>
          </div>
          <p className="ooo-intro">{PERSONAL.intro}</p>
          {PERSONAL.interests?.length > 0 && (
            <div className="tag-row">
              {PERSONAL.interests.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </Motion.section>

      {/* Motion & Video Edits */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <h2 className="section-label">Motion &amp; Video Edits</h2>
        <div className="video-frame">
          <iframe
            src={`https://www.youtube.com/embed/${PERSONAL.videos[0]}`}
            title="Video Edit"
            loading="lazy"
            allowFullScreen
          />
        </div>
        <p className="entry-desc">
          More cuts and reels on{" "}
          <a
            href="https://instagram.com/iaml0kesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            @iaml0kesh
          </a>
          .
        </p>
      </Motion.section>

      {/* Photography */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <h2 className="section-label">Frames &amp; Color Grading</h2>
        <div className="photo-grid">
          {PERSONAL.photos.map((photo, idx) => (
            <Motion.figure
              key={photo.src}
              className="photo-card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE }}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.caption && (
                <figcaption className="photo-caption">
                  {photo.caption}
                </figcaption>
              )}
            </Motion.figure>
          ))}
        </div>
      </Motion.section>
    </>
  );
}
