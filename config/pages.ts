export type ValidPages = "home" | "blogs";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Sohail Ansari — Backend Developer",
    description:
      "Backend Developer specializing in Java, Spring Boot, PostgreSQL, Docker, and full-stack TypeScript systems.",
    metadata: {
      title: "Sohail Ansari — Backend Developer",
      description:
        "Backend Developer with hands-on experience building REST APIs and full-stack applications using Java, Spring Boot, PostgreSQL, Docker, and Next.js.",
    },
  },
  blogs: {
    title: "Sohail's Writing Work",
    description:
      "Deep dives, mental models, and practical write-ups on backend systems, frontend internals, and building software intentionally.",
    metadata: {
      title: "Sohail's Writing Work",
      description:
        "Read technical blogs by Sohail Ansari covering backend systems, React internals, JSX, and disciplined AI-assisted software engineering.",
    },
  },
};
