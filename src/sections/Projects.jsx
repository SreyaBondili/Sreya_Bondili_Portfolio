import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import "./Projects.css";

function ProjectLinks({ githubUrl, liveUrl }) {
  if (!githubUrl && !liveUrl) {
    return (
      <p className="project__link-note">
        GitHub repository link can be added in{" "}
        <code>src/data/portfolioData.js</code>.
      </p>
    );
  }

  return (
    <div className="project__links">
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <FolderGit2 size={16} aria-hidden="true" />
          View on GitHub
        </a>
      )}
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          Live Demo
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const { featured, secondary, additional } = PROJECTS;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Selected work</h2>
          <p className="section-subtitle">
            Practical applications built during my internship and personal learning.
          </p>
        </div>

        {/* Featured Project: ShopSense */}
        <article className="project-featured">
          <div className="project-featured__body">
            <span className="project__context">{featured.context}</span>
            <h3 className="project__title">{featured.title}</h3>
            <p className="project__summary">{featured.summary}</p>

            <div className="project__details">
              <div>
                <h4 className="project__subheading">Problem</h4>
                <p className="project__text">{featured.problem}</p>
              </div>
              <div>
                <h4 className="project__subheading">What I Developed</h4>
                <p className="project__text">{featured.developed}</p>
              </div>
            </div>

            <div className="project__features">
              <h4 className="project__subheading">Key Features</h4>
              <ul>
                {featured.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>

            <div className="project__tech">
              {featured.technologies.map((tech) => (
                <span key={tech} className="project__tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinks
              githubUrl={featured.githubUrl}
              liveUrl={featured.liveUrl}
            />
          </div>
        </article>

        {/* Secondary Project: RAG Chatbot with Workflow */}
        <article className="project-secondary">
          <div className="project-secondary__info">
            <span className="project__context">{secondary.context}</span>
            <h3 className="project__title">{secondary.title}</h3>
            <p className="project__summary">{secondary.summary}</p>

            <div className="project__details">
              <div>
                <h4 className="project__subheading">Problem</h4>
                <p className="project__text">{secondary.problem}</p>
              </div>
              <div>
                <h4 className="project__subheading">What I Developed</h4>
                <p className="project__text">{secondary.developed}</p>
              </div>
            </div>

            <div className="project__tech">
              {secondary.technologies.map((tech) => (
                <span key={tech} className="project__tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinks
              githubUrl={secondary.githubUrl}
              liveUrl={secondary.liveUrl}
            />
          </div>

          <div className="project-secondary__workflow">
            <div className="workflow__header">
              <Layers size={18} aria-hidden="true" />
              <span>Document Q&A Workflow</span>
            </div>
            <ol className="workflow__steps">
              {secondary.workflow.map((step, index) => (
                <li key={step} className="workflow__step">
                  <span className="workflow__step-num">0{index + 1}</span>
                  <span className="workflow__step-label">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* Additional Projects */}
        {additional && additional.length > 0 && (
          <div className="projects__additional">
            {additional.map((proj) => (
              <article key={proj.id} className="project-card">
                <span className="project__context">{proj.context}</span>
                <h3 className="project__title">{proj.title}</h3>
                <p className="project__summary">{proj.summary}</p>
                <div className="project__features">
                  <ul>
                    {proj.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
                <div className="project__tech">
                  {proj.technologies.map((tech) => (
                    <span key={tech} className="project__tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <ProjectLinks githubUrl={proj.githubUrl} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
