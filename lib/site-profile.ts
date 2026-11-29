export const siteUrl = "https://www.akarshjha.dev";
export const profile = {
  id: `${siteUrl}/#person`,
  name: "Akarsh Jha",
  jobTitle: "AI Engineer Trainee and Full-Stack Developer",
  description:
    "Akarsh Jha is an AI Engineer Trainee and full-stack developer who builds AI-powered applications, multi-agent systems, and web applications. He works with LangChain, LangGraph, React, Next.js, TypeScript, and Node.js.",
  image: "https://res.cloudinary.com/dlnzbkyit/image/upload/v1765542527/wmremove-transformed_hr1m9s.jpg",
  profiles: {
    GitHub: "https://github.com/Akarsh-Kumar-Jha",
    LinkedIn: "https://www.linkedin.com/in/akarsh-kumar-jha-178b19297/",
    X: "https://x.com/AkarshJha_",
  },
  topics: [
    "AI engineering",
    "Multi-agent systems",
    "Full-stack web development",
    "LangChain",
    "LangGraph",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
  ],
};

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
