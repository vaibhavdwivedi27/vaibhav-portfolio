import { site } from "./site";

// Shown on the home page and in JSON-LD. The full resume is the PDF (site.resumePdf).
export const job = {
  company: site.company,
  role: "Software Development Engineer 1", // official title, used in structured data
  homeRole: "SDE - Backend & AI",
  period: "December 2023 – Present",
  blurb:
    "Design and build scalable backend services and AI-powered platforms using Java, Spring Boot, Python and FastAPI. Work across microservices, event-driven systems and GenAI, including RAG, MCP, AI agents and multi-agent orchestration.",
};
