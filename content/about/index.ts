// About copy. Edit here; /about and the home page render from this.
export const aboutPreview =
  "I'm a computer science graduate who joined Reliance Jio and now builds backend and AI agent platforms. I love solving complex, real-world problems. Outside work I build personal projects and keep up with new technology and startups.";

export const aboutBody = [
  "I'm Vaibhav, a backend and AI engineer based in Mumbai. I studied computer science and went on to join Reliance Jio, where I work today.",
  "At Jio I design and build scalable backend systems and AI agent platforms. My day-to-day is Java and Spring Boot for services, and Python and FastAPI for GenAI work. That covers microservices, event-driven pipelines, secure APIs, and AI features like RAG, MCP and multi-agent orchestration. I own features end to end, from design to production, and I've mentored interns along the way.",
  "What I enjoy most is solving complex problems, especially real-world ones where the answer isn't obvious. I like taking something messy, such as heavy traffic, unreliable systems or unclear requirements, and turning it into software that holds up in production and makes someone's work easier.",
  "Outside work I build personal projects to try new ideas, and I stay active on recent technology. I'm also interested in startups, and in how good products get built from an idea.",
];

// Generic on purpose: no college or CGPA (the PDF has the full detail).
export const educationShort = "B.Tech, Computer Science · 2019–2023";

export const focusAreas = [
  "Backend engineering",
  "Distributed systems",
  "Event-driven architecture",
  "GenAI and AI agents",
  "Problem solving",
];

// Tech I work with (from the resume PDF).
export const tech: [string, string][] = [
  ["Languages", "Java, Python, SQL"],
  ["Frameworks", "Spring Boot, Spring Security, FastAPI"],
  ["Messaging & data", "Kafka, GCP Pub/Sub, Redis, PostgreSQL, MySQL, MongoDB"],
  ["Cloud & DevOps", "GCP, AWS, Docker, CI/CD"],
  ["GenAI", "LLM APIs, RAG, embeddings, vector databases, MCP, A2A, Google ADK"],
];

// Single source for interests: used on Home, About and /now. Rendered as a comma list, first letter capitalised.
export const personal = [
  "cricket",
  "running",
  "current affairs",
  "geopolitics",
  "Indian politics",
  "startups",
  "books and travel",
];
