export interface Experience {
  id: number;
  role: string;
  company: string;
  logo: string;
  website: string;
  location: string;
  period: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "SDE Intern",
    company: "TaskLabs",
    logo: "assets/logos/tasklabs-logo.png",
    website: "https://www.tasklabs.app/",
    location: "Remote",
    period: "April 2025 - October 2025 (6 months)",
    description:
      "Working as a Software Development Engineer Intern at TaskLabs, developing Chrome Extensions and improving web applications with a focus on user experience and performance optimization.",
    responsibilities: [
      "Developed Chrome Extensions using React.js and Vite, enhancing drag-and-drop and item reordering capabilities",
      "Integrated Redux for state management, streamlining search functionalities and optimizing dashboard modules",
      "Improved dynamic UI updates and resolved bugs to ensure seamless component interactions",
      "Contributed to Selenium test automation, enhancing QA processes and product reliability",
      "Optimized internal dashboards and feedback pages with Next.js, significantly improving performance and SEO",
    ],
    skills: [
      "React.js",
      "Redux",
      "Chrome Extensions",
      "Vite",
      "Next.js",
      "Selenium",
      "Git",
    ],
  },
  {
    id: 2,
    role: "SDET Intern",
    company: "Cognizant Technology Solutions",
    logo: "assets/logos/cognizant-logo.png",
    website: "https://www.cognizant.com/",
    location: "Coimbatore",
    period: "Mar 2026 - Jul 2026",
    description:
      "Completed an SDET internship focused on automation testing, SQL validation, and full-stack testing workflows.",
    responsibilities: [
      "Built UI automation frameworks using Java, Selenium WebDriver, TestNG, and Cucumber (BDD).",
      "Automated and validated REST APIs using Rest Assured for functional and regression testing.",
      "Worked with Spring Boot and Angular applications to implement end-to-end test automation.",
    ],
    skills: [
      "Automation Testing",
      "SQL Validation",
      "Full-Stack Testing",
      "Test Design",
      "Debugging",
      "Database Validation",
    ],
  },
  {
    id: 3,
    role: "Software Engineer in Test (Development-focused)",
    company: "Cognizant Technology Solutions",
    logo: "assets/logos/cognizant-logo.png",
    website: "https://www.cognizant.com/",
    location: "Kolkata",
    period: "Aug 2026 - Present",
    description:
      "Building full-stack internal applications and AI agents that give engineering and testing teams self-service tools and automate multi-step workflows.",
    responsibilities: [
      "Build full-stack internal applications that give testing teams self-service tools for test management, execution, and reporting.",
      "Develop LangGraph and LangChain agents that automate multi-step engineering workflows using tool calling and retrieval.",
      "Use Claude Code agents to speed up feature development and repetitive engineering tasks across the team.",
      "Own Java, Selenium, TestNG, Cucumber, and Rest Assured frameworks for Spring Boot and Angular applications.",
    ],
    skills: [
      "Full-Stack Development",
      "LangGraph",
      "LangChain",
      "Claude Code",
      "Automation Testing",
      "Java",
      "Selenium",
      "TestNG",
      "Cucumber",
      "Rest Assured",
    ],
  },
];
