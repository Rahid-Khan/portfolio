import { Portrait } from "@/components/Portrait";
import { EvaluationFigure, Trace } from "@/components/ProjectEvidence";
import { ResearchWalkthrough } from "@/components/ResearchWalkthrough";
import Contact from "@/components/sections/Contact";
import { portfolio, projectPath, projects } from "@/lib/data";

const keywords = [
  { label: "Python", href: "#skills" },
  { label: "MCP", href: "#mcp-research-agent" },
  { label: "FastAPI", href: "#multi-user-rag-platform" },
  { label: "Retrieval", href: "#multi-user-rag-platform" },
  { label: "Computer Vision", href: "#eye-disease-classification" },
];

export default function Home() {
  const { personal, resume, timeline, skills } = portfolio;
  const { education } = personal;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="container hero" id="hero" aria-labelledby="name">
        <div className="intro">
          <p className="location">{personal.location}</p>
          <h1 id="name">{personal.name}</h1>
          <p className="role">{personal.title}</p>
          <p className="summary">
            I’m in my {education.semester.toLowerCase()} of a {education.degree} in Peshawar. {personal.summary}
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">View my projects</a>
            <a className="button secondary" href={resume.pdfUrl} download>Download résumé</a>
            <a className="button text-button" href="#contact">Contact me</a>
          </div>
        </div>
        <div className="portrait-frame">
          <Portrait src="/profile/rahid-khan-headshot.jpg" name={personal.name} />
        </div>
      </section>

      <nav aria-label="Skills and related projects" className="keyword-band">
        <ul className="container keyword-list" role="list">
          {keywords.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
        </ul>
      </nav>

      <section className="container section work" id="projects" aria-labelledby="work-title">
        <h2 id="work-title">Featured projects</h2>
        <div className="work-grid">
          {projects.map((project, index) => (
            <article key={project.id} id={project.id} className={index === 0 ? "project-card featured" : "project-card"}>
              <div className="project-copy">
                <p className="eyebrow">{project.category}</p>
                <h3><a href={projectPath(project.id)}>{project.title}</a></h3>
                <p>{project.problem}</p>
              </div>
              <div className="project-figure">
                {index === 0 && project.evidence.trace && <ResearchWalkthrough trace={project.evidence.trace} />}
                {index !== 0 && project.evidence.trace && <Trace trace={project.evidence.trace} />}
                {project.evidence.figure && <EvaluationFigure figure={project.evidence.figure} />}
              </div>
              <div className="project-copy project-notes">
                <dl className="project-details">
                  <div><dt>My contribution</dt><dd>{project.preview.contribution}</dd></div>
                  <div><dt>Engineering decision</dt><dd>{project.preview.decision}</dd></div>
                  <div><dt>What I observed</dt><dd>{project.preview.outcome}</dd></div>
                </dl>
                <ul className="tags" aria-label="Technology stack" role="list">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="actions">
                  <a className="button secondary" href={projectPath(project.id)} aria-label={`Read case study for ${project.title}`}>Read case study</a>
                  <a className="button text-button" href={project.githubUrl} aria-label={`View source for ${project.title}`}>View source</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container section about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p className="about-copy">{personal.about}</p>
        <div id="skills">
          <h3 className="subheading">Skills</h3>
          <div className="skills-grid">
            {skills.map(({ projectId, title, detail }) => (
              <div key={projectId} className="skill">
                <h4>{title}</h4>
                <p>{detail}</p>
                <a href={projectPath(projectId)}>See how I used it</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="education" aria-labelledby="education-title">
        <h2 id="education-title">Education & credentials</h2>
        <div className="education-grid">
          <div id="timeline" className="credential education">
            <p className="eyebrow">{education.semester} · Expected {education.expectedGraduation}</p>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
          </div>
          {timeline.certifications.map(({ name, issuer, date, document }) => (
            <div className="credential" id="certificates" key={name}>
              <p className="eyebrow">{issuer} · {date}</p>
              <h3>{name}</h3>
              {document && <a href={document}>See training listed in my résumé (PDF)</a>}
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
