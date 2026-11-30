import { motion as Motion } from "framer-motion";
import {
  EXPERIENCE,
  EDUCATION,
  PROJECTS,
  CERTIFICATIONS,
  SKILLS,
} from "../data/portfolioData";

const EASE = [0.22, 1, 0.36, 1];

const sectionReveal = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.24, ease: EASE },
};

export function WorkTab() {
  return (
    <>
      {/* Experience */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <h2 className="section-label">Experience</h2>
        <div className="entry-list">
          {EXPERIENCE.map((exp, idx) => (
            <div key={idx} className="entry-item">
              <div className="entry-header">
                <h3 className="entry-title">{exp.role}</h3>
                <span className="entry-meta">{exp.period}</span>
              </div>
              <p className="entry-org">{exp.company}</p>
              {exp.highlights?.length ? (
                <ul className="entry-bullets">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                exp.description && (
                  <p className="entry-desc">{exp.description}</p>
                )
              )}
            </div>
          ))}
        </div>
      </Motion.section>

      {/* Projects */}
      <Motion.section
        id="projects"
        className="editorial-section"
        {...sectionReveal}
      >
        <h2 className="section-label">Selected Projects</h2>
        <div className="project-list">
          {PROJECTS.map((project, idx) => (
            <Motion.article
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE }}
            >
              <div className="project-title-row">
                <h3 className="project-title">{project.title}</h3>
                {(project.github || project.live) && (
                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Code ↗
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
              <p className="entry-desc">{project.description}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </Motion.article>
          ))}
        </div>
      </Motion.section>

      {/* Verified Certifications with Credly Badges */}
      <Motion.section
        id="certifications"
        className="editorial-section"
        {...sectionReveal}
      >
        <h2 className="section-label">Verified Certifications</h2>
        <div className="cert-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <Motion.a
              key={cert.url}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.2, delay: idx * 0.04, ease: EASE }}
            >
              <div className="cert-top">
                {cert.badge && (
                  <div className="cert-badge-wrap">
                    <img
                      src={cert.badge}
                      alt={`${cert.title} badge`}
                      className="cert-badge"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="cert-body">
                  <h3 className="cert-name">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
              <span className="cert-verify">Verify on Credly ↗</span>
            </Motion.a>
          ))}
        </div>
      </Motion.section>

      {/* Technical Stack */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <h2 className="section-label">Technical Stack</h2>
        <div className="skills-group">
          {SKILLS.map((group) => (
            <div key={group.category} className="skill-row">
              <span className="skill-cat">{group.category}</span>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Motion.section>

      {/* Education */}
      <Motion.section className="editorial-section" {...sectionReveal}>
        <h2 className="section-label">Education</h2>
        <div className="entry-list">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="entry-item">
              <div className="entry-header">
                <h3 className="entry-title">{edu.degree}</h3>
                <span className="entry-meta">{edu.period}</span>
              </div>
              <p className="entry-org">
                {edu.institution}
                {edu.detail ? ` · ${edu.detail}` : ""}
              </p>
            </div>
          ))}
        </div>
      </Motion.section>
    </>
  );
}
