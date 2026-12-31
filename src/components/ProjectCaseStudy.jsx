import { ArrowLeft } from "lucide-react";

function ProjectCaseStudy({ project }) {
  if (!project) {
    return (
      <section className="case-study-missing container">
        <p className="eyebrow">Case study</p>
        <h1>Project not found</h1>
        <a className="text-link" href="/#projects">
          <ArrowLeft size={17} />
          Back to projects
        </a>
      </section>
    );
  }

  const sections = [
    { title: "Project context", content: project.caseStudy.context },
    { title: "The challenge", content: project.caseStudy.challenge },
    { title: "Engineering approach", content: project.caseStudy.approach },
    { title: "Delivered outcome", content: project.caseStudy.targetEndState },
    {
      title: "Technology & methods",
      content: project.caseStudy.technicalDirection,
    },
  ];

  return (
    <article className="case-study-page">
      <section className="case-study-intro">
        <div className="container">
          <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
            <a className="case-study-back" href="/#projects">
              <ArrowLeft size={17} strokeWidth={2} />
              All projects
            </a>
          </nav>
          <p className="eyebrow">Case study / {project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-study-lede">{project.description}</p>
          <div
            className={`project-visual case-study-visual project-${project.accent}`}
            aria-label={`${project.category} project banner`}
            role="img"
          >
            <span>
              Project {project.number} / {project.category}
            </span>
          </div>
          <div className="case-study-meta">
            <span>
              Project <strong>{project.number}</strong>
            </span>
            <span>
              Status <strong>{project.status.label}</strong>
            </span>
            <span>
              Current stage <strong>{project.stage}</strong>
            </span>
            {project.nextMilestone !== "None" && (
              <span>
                Next milestone <strong>{project.nextMilestone}</strong>
              </span>
            )}
          </div>
          <p className="case-study-status-note">{project.status.detail}</p>
          {project.repository && (
            <a
              className="text-link"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Repository
            </a>
          )}
        </div>
      </section>

      <div className="container case-study-content">
        <div className="case-study-sections">
          {sections.map((section, index) => (
            <section className="case-study-section" key={section.title}>
              <p className="eyebrow">0{index + 1}</p>
              <h2>{section.title}</h2>
              <p>{section.content}</p>
            </section>
          ))}
          <section className="case-study-section">
            <p className="eyebrow">06</p>
            <h2>Deliverables</h2>
            <ul className="case-study-deliverables">
              {project.caseStudy.deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="case-study-aside">
          <p className="eyebrow">Technical direction</p>
          <h2>Tools & methods</h2>
          <ul>
            {project.caseStudy.tools.map((tool) => (
              <li className="case-study-tool" key={tool.name}>
                <span>{tool.name}</span>
                <span
                  className={`milestone-state state-${tool.state.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {tool.state}
                </span>
              </li>
            ))}
          </ul>
          <div className="case-study-scope">
            <h3>Scope note</h3>
            <p className="case-study-note">{project.caseStudy.scopeNote}</p>
          </div>
        </aside>
      </div>

      <section className="case-study-trajectory">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Development trajectory</p>
            <h2>Milestones</h2>
            <p className="case-study-trajectory-intro">
              Completed milestones show the implemented development journey.
            </p>
          </div>
          <ol className="milestone-list">
            {project.caseStudy.trajectory.map((milestone, index) => (
              <li
                className={`milestone-item milestone-${milestone.state.toLowerCase()}`}
                key={milestone.title}
              >
                <span className="milestone-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="milestone-copy">
                  <div className="milestone-heading">
                    <h3>{milestone.title}</h3>
                    <span
                      className={`milestone-state state-${milestone.state.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {milestone.state}
                    </span>
                  </div>
                  <p>{milestone.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          {project.nextMilestone !== "None" && (
            <div className="next-milestone-callout">
              <p className="eyebrow">Next milestone</p>
              <h3>{project.nextMilestone}</h3>
            </div>
          )}
        </div>
      </section>

      <div className="container case-study-return">
        <a className="text-link" href="/#projects">
          <ArrowLeft size={17} />
          Back to all projects
        </a>
      </div>
    </article>
  );
}

export default ProjectCaseStudy;
