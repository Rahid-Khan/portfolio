import portfolioJson from "../config/portfolio.json";
import type { PortfolioConfig, Project } from "./types";

export const portfolio = portfolioJson satisfies PortfolioConfig;
export const projects: readonly Project[] = portfolio.projects;
export const origin = "https://rahid-khan.vercel.app";
export const projectPath = (id: string) => `/projects/${id}`;
