export interface FlowStep {
  label: string;
  detail: string;
}

export interface EvidenceLink {
  label: string;
  href: string;
}

export interface RecordedTrace {
  prompt: string;
  steps: FlowStep[];
  caption: string;
  citation?: EvidenceLink;
}

export interface ProjectMetric {
  value: string;
  label: string;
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
    trace?: RecordedTrace;
    metrics?: { caption: string; rows: { label: string; value: string }[] };
    figure?: { src: string; width: number; height: number; alt: string; caption: string };
  };
  limitation: string;
  preview: { contribution: string; decision: string; outcome: string };
  inspect: EvidenceLink[];
  cardMetrics: ProjectMetric[];
  cover: "research" | "rag" | "vision";
}

export interface Milestone {
  title: string;
  organization: string;
  dates: string;
  detail: string;
  tone: "lime" | "pink" | "ink";
}

export interface SkillGroup {
  title: string;
  tone: "lime" | "pink" | "ink";
  items: string[];
}

export interface QuickStat {
  value: string;
  label: string;
  note: string;
  tone: "lime" | "ink" | "dark";
}

export interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    location: string;
    email: string;
    summary: string;
    about: string;
    heroSummary: string;
    roles: string[];
    education: { degree: string; institution: string; semester: string; expectedGraduation: string };
  };
  social: { github: string; linkedin: string; email: string };
  resume: { pdfUrl: string };
  skills: { projectId: string; title: string; detail: string }[];
  skillGroups: SkillGroup[];
  currentlyFocused: string[];
  whatIBuild: string[];
  workflow: { step: string; title: string; detail: string }[];
  milestones: Milestone[];
  quickProfile: {
    stats: QuickStat[];
    approachTitle: string;
    approach: string;
  };
  projects: Project[];
  timeline: {
    certifications: { name: string; issuer: string; date: string; document?: string; detail: string }[];
  };
}
