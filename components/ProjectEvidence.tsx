import Image from "next/image";
import type { FlowStep, Project } from "@/lib/types";

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flow-list">
      {steps.map(({ label, detail }) => (
        <li key={label}>
          <strong>{label}</strong>
          <span>{detail}</span>
        </li>
      ))}
    </ol>
  );
}

export function Trace({ trace }: { trace: NonNullable<Project["evidence"]["trace"]> }) {
  return (
    <figure className="trace">
      <div className="trace-surface">
        <div className="trace-header">
          <span className="trace-indicator" aria-hidden="true" />
          <span>Recorded example</span>
        </div>
        <div className="trace-content">
          <p className="trace-prompt"><span>Prompt</span> {trace.prompt}</p>
          <Flow steps={trace.steps} />
          {trace.citation && <a className="trace-source" href={trace.citation.href}>{trace.citation.label}</a>}
        </div>
      </div>
      <figcaption>{trace.caption}</figcaption>
    </figure>
  );
}

export function EvaluationFigure({ figure }: { figure: NonNullable<Project["evidence"]["figure"]> }) {
  return (
    <figure className="evaluation-figure">
      <a href={figure.src} aria-label="Open full-size ensemble confusion matrix">
        <Image
          src={figure.src}
          width={figure.width}
          height={figure.height}
          sizes="(max-width: 800px) 90vw, 760px"
          alt={figure.alt}
        />
      </a>
      <figcaption>{figure.caption} <a href={figure.src}>View full-size matrix</a></figcaption>
    </figure>
  );
}
