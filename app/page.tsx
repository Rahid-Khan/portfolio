import Contact from "@/components/sections/Contact";
import { Trace } from "@/components/ProjectEvidence";
import { portfolio, projectPath, projects } from "@/lib/data";

export default function Home() {
  const { personal, resume, timeline, skills } = portfolio;
  const [featured] = projects;
  const trace = featured.evidence.trace;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="container hero" id="hero" aria-labelledby="name">
        <div className="intro">
          <p className="location"><span aria-hidden="true" />{personal.location}</p>
          <h1 id="name">{personal.name}</h1>
          <p className="role">{personal.title}</p>
          <p className="summary">{personal.summary}</p>
          <div className="actions">
            <a className="button primary" href="#projects">Explore projects</a>
            <a className="button secondary" href={resume.pdfUrl} download>Download résumé</a>
          </div>
        </div>
        <div className="hero-artifact">
          <a className="artifact-title" href={projectPath(featured.id)}>{featured.title}</a>
          {trace && <Trace trace={trace} />}
        </div>
      </section>

      <section className="container section work" id="projects" aria-labelledby="work-title">
        <h2 id="work-title">Selected Work</h2>
        <div className="work-grid">
          {projects.map((project, index) => (
            <article key={project.id} className={index === 0 ? "project-card featured" : "project-card"}>
              <a className="card-link" href={projectPath(project.id)}>
                <span className="eyebrow">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tags" aria-label="Technology stack">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <span className="card-action">Read case study</span>
              </a>
              {index === 0 && (
                <div className="featured-summary">
                  <span className="eyebrow">Architecture</span>
                  <ol>
                    {featured.architecture.steps.map(({ label }) => <li key={label}>{label}</li>)}
                  </ol>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="container section" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Engineering skills</h2>
        <div className="skills-grid">
          {skills.map(({ projectId, title, detail }) => (
            <div key={projectId} className="skill">
              <h3><a href={projectPath(projectId)}>{title}</a></h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section about-grid" id="about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About</h2>
          <p>{personal.about}</p>
        </div>
        <div className="education" id="timeline">
          <h3>Education</h3>
          {timeline.education.map(({ degree, institution, date }) => (
            <div className="credential" key={degree}>
              <strong>{degree}</strong>
              <p>{institution}</p>
              <span>{date}</span>
            </div>
          ))}
          <h3 id="certificates">Credentials</h3>
          {timeline.certifications.map(({ name, issuer, date }) => (
            <div className="credential" key={name}>
              <strong>{name}</strong>
              <p>{issuer} · {date}</p>
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
