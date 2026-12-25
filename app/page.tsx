import { Portrait } from "@/components/Portrait";
import { ProjectCover } from "@/components/ProjectCover";
import { Typewriter } from "@/components/Typewriter";
import Contact from "@/components/sections/Contact";
import { portfolio, projectPath, projects } from "@/lib/data";

const marquee = ["Data", "Model", "Train", "Predict", "Optimize", "Deploy", "Impact", "Innovate"];

export default function Home() {
  const { personal, resume, currentlyFocused, whatIBuild, workflow, milestones, skillGroups, quickProfile, timeline } = portfolio;

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero" id="top" aria-labelledby="name">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="intro">
            <h1 id="name">
              {personal.name}
              <span className="name-dot" aria-hidden="true" />
            </h1>
            <p className="role-badge">
              <Typewriter words={personal.roles} />
            </p>
            <p className="summary">{personal.heroSummary}</p>
            <div className="hero-actions">
              <a className="button dark" href="#projects">View Projects</a>
              <a className="button ghost" href="#contact">Contact Me</a>
              <a className="button ghost" href={resume.pdfUrl}>Resume</a>
            </div>
          </div>
          <Portrait src="/profile/rahid-khan-headshot.jpg" name={personal.name} />
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee, ...marquee, ...marquee].map((item, index) => (
              <span key={`${item}-${index}`}>{item}<i>✦</i></span>
            ))}
          </div>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="about-title">About<span>.</span></h2>
            <span className="kicker">01 / Who I am</span>
          </div>
          <div className="about-grid">
            <article className="card about-card">
              <p>
                I am an Artificial Intelligence undergraduate interested in building{" "}
                <mark className="lime">machine learning systems</mark> that solve practical problems. My work spans{" "}
                <mark className="pink">LLM agents</mark>, <mark className="lime">retrieval-augmented generation</mark>,{" "}
                <mark className="pink">computer vision</mark>, and end-to-end AI application development from raw data to deployed APIs.
              </p>
              <p className="muted">Currently learning, building, testing, and shipping.</p>
              <ul className="meta-pills">
                <li>{personal.location}</li>
                <li>AI/ML Engineer</li>
                <li>{personal.education.semester}</li>
              </ul>
            </article>
            <article className="card build-card">
              <h3>What I build</h3>
              <ul>
                {whatIBuild.map((item) => <li key={item}><span>→</span>{item}</li>)}
              </ul>
            </article>
          </div>
          <article className="workflow-card">
            <div className="workflow-head">
              <span className="workflow-icon" aria-hidden="true">↗</span>
              <div>
                <h3>How I work</h3>
                <p>Engineering workflow</p>
              </div>
            </div>
            <ol className="workflow-steps">
              {workflow.map(({ step, title, detail }) => (
                <li key={step}>
                  <span>{step}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
          <article className="card focus-card">
            <p className="focus-label">Currently focused on</p>
            <ul className="focus-pills">
              {currentlyFocused.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="section experience" id="experience" aria-labelledby="experience-title">
        <div className="wrap">
          <div className="section-head center">
            <h2 id="experience-title">Experience & Education<span>.</span></h2>
            <span className="kicker">Milestones Timeline</span>
          </div>
          <ol className="timeline">
            {milestones.map((item, index) => (
              <li key={item.title} className={index % 2 === 0 ? "left" : "right"}>
                <span className={`timeline-dot ${item.tone}`} />
                <article className="card timeline-card">
                  <div className="timeline-top">
                    <div>
                      <h3>{item.title}</h3>
                      <p className="org">{item.organization}</p>
                    </div>
                    <span className={`date-badge ${item.tone}`}>{item.dates}</span>
                  </div>
                  <p>{item.detail}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section skills" id="skills" aria-labelledby="skills-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="skills-title">Skills & Tools<span>.</span></h2>
            <span className="kicker">02 / Core competencies</span>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article key={group.title} className={`card skill-card${index === 1 ? " offset" : ""}`}>
                <span className={`skill-label ${group.tone}`}>{group.title}</span>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects" id="projects" aria-labelledby="projects-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="projects-title">Featured Projects<span>.</span></h2>
              <p className="section-sub">Applied ML systems, not template demos</p>
            </div>
            <span className="kicker">03 / Case studies</span>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article key={project.id} id={project.id} className="project-card">
                <div className="project-copy">
                  <div className="project-meta">
                    <span className={`skill-label ${index === 1 ? "ink" : "lime"}`}>{project.category}</span>
                    <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-lede">{project.description}</p>
                  <div className="project-block">
                    <h4><i className="dot pink" /> The Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                  <div className="project-block">
                    <h4><i className="dot lime" /> Architecture Decisions</h4>
                    <p>{project.decision.detail}</p>
                  </div>
                  <dl className="project-metrics">
                    {project.cardMetrics.map(({ value, label }) => (
                      <div key={label}>
                        <dt>{value}</dt>
                        <dd>{label}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="tags">
                    {project.stack.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="project-visual">
                  <ProjectCover cover={project.cover} title={project.title} />
                  <div className="project-actions">
                    {project.liveUrl && <a className="live" href={project.liveUrl}>Live Demo</a>}
                    <a href={project.githubUrl}>View Source</a>
                    <a href={projectPath(project.id)}>Deep Dive ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section certificates" id="certificates" aria-labelledby="certificates-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="certificates-title">Certifications<span>.</span></h2>
              <p className="section-sub">Professional credentials — NAVTTC</p>
            </div>
            <span className="kicker dark">05 / Credentials</span>
          </div>
          <div className="cert-grid">
            {timeline.certifications.map((cert) => (
              <article key={cert.name} className="card cert-card">
                <span className="cert-badge">{cert.issuer} • {cert.date}</span>
                <h3>{cert.name}</h3>
                <p>{cert.detail}</p>
                {cert.document && <a href={cert.document}>View certificate ↗</a>}
              </article>
            ))}
          </div>
          <a className="button dark cert-all" href={resume.pdfUrl}>View résumé ↗</a>
        </div>
      </section>

      <section className="section profile" id="impact" aria-labelledby="profile-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="profile-title">Quick Profile<span>.</span></h2>
            <span className="kicker ghost">04 / At a glance</span>
          </div>
          <div className="stat-grid">
            {quickProfile.stats.map((stat) => (
              <article key={stat.label} className={`stat-card ${stat.tone}`}>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-note">{stat.note}</p>
              </article>
            ))}
          </div>
          <article className="approach-card">
            <h3>{quickProfile.approachTitle}</h3>
            <p>{quickProfile.approach}</p>
          </article>
        </div>
      </section>

      <Contact />
    </main>
  );
}
