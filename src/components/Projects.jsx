import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section className="content-section projects-section" id="projects">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">Projects</p>
          <h2>Selected Projects &amp; Engineering Initiatives</h2>
          <p className="projects-intro">
            FINANCIAL INTELLIGENCE ECOSYSTEM — one super nexus, four specialised
            platforms, one coherent financial intelligence ecosystem. AtlasBank
            and Sentinel are independently developed platforms: one for
            financial transaction data engineering and one for trusted risk and
            compliance information management.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div
                className={`project-visual project-${project.accent}`}
                aria-hidden="true"
              >
                <span>{project.cardLabel}</span>
              </div>
              <div className="project-body">
                <div className="project-card-topline">
                  <span className="project-number">Project {project.number}</span>
                  <span
                    className={`project-status status-${project.status.state.replace(/\s+/g, "-")}`}
                  >
                    {project.status.label}
                  </span>
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <dl className="project-card-details">
                  <div>
                    <dt>Current stage</dt>
                    <dd>{project.stage}</dd>
                  </div>
                  {project.nextMilestone !== "None" && (
                    <div>
                      <dt>Next milestone</dt>
                      <dd>{project.nextMilestone}</dd>
                    </div>
                  )}
                </dl>
                <a href={`/projects/${project.slug}`} className="text-link">
                  Explore Project
                </a>
                {project.repository && (
                  <a
                    href={project.repository}
                    className="text-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View GitHub Repository
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
