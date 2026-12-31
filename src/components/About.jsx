import { profile } from "../data/portfolioData";

function About() {
  return (
    <section className="content-section" id="about">
      <div className="container narrow">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Software engineering grounded in data and business context.</h2>
        </div>

        <div className="about-grid">
          <div>
            <p>
              I am a software and data professional specialising in data
              engineering, with practical interests across analytics and
              FinTech. I build reliable data platforms and workflows that
              improve data quality, governance, reporting and decision support.
            </p>
            <p>
              I am also completing a Data Analytics Internship in Research &
              Insight at FNB, where I apply analytical problem solving,
              operational reporting and research-led thinking to understand
              business questions and communicate evidence clearly.
            </p>
          </div>

          <div className="about-card">
            <h3>Professional positioning</h3>
            <ul>
              <li>Data Engineering · Analytics · FinTech</li>
              <li>Reliable financial data workflows</li>
              <li>Data quality and governance</li>
              <li>Research-led decision support</li>
            </ul>
            <div className="contact-inline">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>•</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
