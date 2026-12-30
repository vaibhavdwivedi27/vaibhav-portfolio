import { personal } from "../about";

// Single source for /now and the home "Now" section. Edit here, then bump nowUpdated.
export const nowUpdated = "2026-12-30";

export const now = {
  building: ["Personal SaaS products."],
  learning: ["Distributed systems, system design, Generative AI (GenAI), and DSA problem-solving."],
  exploring: ["Machine Learning (ML), Applied AI, and AI models."],
  reading: ["Self-help books and personal development."],
  interests: [personal.join(", ").replace(/^./, (c) => c.toUpperCase()) + "."], // same list as About / Home
};

// Home page summary: building / learning / exploring only.
export const nowSummary: [string, string[]][] = [
  ["Building", now.building],
  ["Learning", now.learning],
  ["Exploring", now.exploring],
];
