export interface FlowStep {
  label: string;
  detail: string;
}

interface EvidenceLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  problem: string;
  contribution: string;
  architecture: { caption: string; steps: FlowStep[] };
  decision: { title: string; detail: string };
  evidence: {
    title: string;
    detail: string;
    links: EvidenceLink[];
    trace?: { prompt: string; steps: FlowStep[]; caption: string; citation?: EvidenceLink };
    metrics?: { caption: string; rows: { label: string; value: string }[] };
    figure?: { src: string; width: number; height: number; alt: string; caption: string };
  };
  limitation: string;
  inspect: EvidenceLink[];
}

export interface PortfolioConfig {
  personal: { name: string; title: string; location: string; email: string; summary: string; about: string };
  social: { github: string; linkedin: string; email: string };
  resume: { pdfUrl: string };
  skills: { projectId: string; title: string; detail: string }[];
  projects: Project[];
  timeline: {
    education: { degree: string; institution: string; date: string }[];
    certifications: { name: string; issuer: string; date: string }[];
  };
}
