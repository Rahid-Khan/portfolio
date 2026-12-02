import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EvaluationFigure, Flow, Trace } from "@/components/ProjectEvidence";
import { portfolio, projectPath, projects } from "@/lib/data";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

async function getProject(params: RouteProps["params"]) {
  const { slug } = await params;
  const project = projects.find(({ id }) => id === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { id, title, description } = await getProject(params);
  const url = projectPath(id);
  const shareTitle = `${title} | ${portfolio.personal.name}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: shareTitle, description, url, type: "article", siteName: portfolio.personal.name },
    twitter: { card: "summary", title: shareTitle, description },
  };
}

export default async function CaseStudy({ params }: RouteProps) {
  const project = await getProject(params);
  const { category, title, description, githubUrl, liveUrl, stack, architecture, decision, evidence } = project;

  return (
    <main id="main-content" tabIndex={-1} className="container case-page">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Preserve native fragment navigation. */}
      <a className="back-link" href="/#projects">All projects</a>
      <article>
        <div className="case-header">
          <p className="eyebrow">{category}</p>
          <h1>{title}</h1>
          <p className="case-lede">{description}</p>
          <ul className="tags" aria-label="Technology stack">
            {stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="actions">
            <a className="button primary" href={githubUrl}>View source on GitHub</a>
            {liveUrl && <a className="button secondary" href={liveUrl}>Open live demo</a>}
          </div>
        </div>

        <div className="case-body">
          <section aria-labelledby="problem">
            <h2 id="problem">Problem</h2>
            <p>{project.problem}</p>
          </section>
          <section aria-labelledby="contribution">
            <h2 id="contribution">My contribution</h2>
            <p>{project.contribution}</p>
          </section>
          <section aria-labelledby="architecture">
            <h2 id="architecture">Architecture</h2>
            <figure className="architecture">
              <Flow steps={architecture.steps} />
              <figcaption>{architecture.caption}</figcaption>
            </figure>
          </section>
          <section aria-labelledby="decision">
            <h2 id="decision">{decision.title}</h2>
            <p>{decision.detail}</p>
          </section>
          <section aria-labelledby="evidence">
            <h2 id="evidence">{evidence.title}</h2>
            <p>{evidence.detail}</p>
            {evidence.trace && <Trace trace={evidence.trace} />}
            {evidence.metrics && (
              <table className="metrics">
                <caption>{evidence.metrics.caption}</caption>
                <thead><tr><th scope="col">Model</th><th scope="col">Accuracy</th></tr></thead>
                <tbody>
                  {evidence.metrics.rows.map(({ label, value }) => (
                    <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {evidence.figure && <EvaluationFigure figure={evidence.figure} />}
            <ul className="evidence-links">
              {evidence.links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </section>
          <section aria-labelledby="limits">
            <h2 id="limits">Limitations</h2>
            <p>{project.limitation}</p>
          </section>
          <section aria-labelledby="inspect">
            <h2 id="inspect">Inspect the implementation</h2>
            <ul className="evidence-links">
              {project.inspect.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
