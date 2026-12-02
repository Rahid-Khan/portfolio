"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { RecordedTrace } from "@/lib/types";
import { Flow } from "./ProjectEvidence";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

const noSubscription = () => () => {};

export function ResearchWalkthrough({ trace }: { trace: RecordedTrace }) {
  const figure = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const hydrated = useSyncExternalStore(noSubscription, () => true, () => false);
  const reduced = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(motionQuery).matches, () => true);
  const visible = useSyncExternalStore(subscribeToVisibility, () => !document.hidden, () => false);
  const steps = [{ label: "Ask a question", detail: trace.prompt }, ...trace.steps];

  useEffect(() => {
    if (!figure.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || reduced || !visible || !inView) return;
    const interval = window.setInterval(() => setStage((current) => (current + 1) % steps.length), 2200);
    return () => window.clearInterval(interval);
  }, [inView, paused, reduced, steps.length, visible]);

  return (
    <figure className="walkthrough" ref={figure}>
      <div className="walkthrough-panel">
        <div className="walkthrough-heading">
          <p>Recorded research run</p>
          {hydrated && !reduced && (
            <button type="button" className="button secondary compact" onClick={() => setPaused(!paused)}>
              {paused ? "Play walkthrough" : "Pause walkthrough"}
            </button>
          )}
        </div>
        {hydrated && (
          <ol className="stage-list" aria-label="Research stages" role="list">
            {steps.map(({ label }, index) => (
              <li key={label}>
                <button
                  type="button"
                  aria-pressed={stage === index}
                  onClick={() => { setStage(index); setPaused(true); }}
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{label}
                </button>
              </li>
            ))}
          </ol>
        )}
        {hydrated && (
          <div className="stage-detail" aria-live={paused ? "polite" : "off"}>
            <strong>{steps[stage].label}</strong>
            <p>{steps[stage].detail}</p>
          </div>
        )}
        {(!hydrated || reduced) && <Flow steps={steps} />}
        {trace.citation && <a className="trace-source" href={trace.citation.href}>{trace.citation.label}</a>}
      </div>
      <figcaption>{trace.caption}</figcaption>
    </figure>
  );
}
