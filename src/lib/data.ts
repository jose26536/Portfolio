// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Jose Barros",
  fullName: "Jose Fernandes Moreno Barros",
  title: "Senior Full Stack Engineer",
  tagline:
    "I build scalable web applications, APIs and cloud-native systems that hold up in production.",
  location: "Serra Talhada, Pernambuco, Brazil",
  availability: "Open to remote opportunities",
  email: "josebarros26536@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-b-0b640244a/",
  // Add your GitHub profile URL here to show it in the hero and footer.
  github: "",
  // Put a PDF in /public (e.g. public/resume.pdf) and set the path here to show a resume button.
  resume: "",
  summary: [
    "I'm a Senior Full Stack Engineer with 10+ years of experience designing, building and supporting enterprise software, from React and Next.js front ends to Python, Node.js and .NET services running on AWS and Azure.",
    "I've led engineering teams on microservice SaaS platforms, modernized legacy systems into maintainable services, and shipped features used by more than 100,000 people, often in regulated industries like healthcare where security and reliability come first.",
    "I care about clean, tested code, close collaboration with product and design, and using AI-assisted tools like Claude Code and Cursor to deliver faster without lowering the bar.",
  ],
};

export const stats = [
  { value: "10+", label: "Years of experience" },
  { value: "100K+", label: "Users served by shipped features" },
  { value: "90%+", label: "Test coverage achieved" },
  { value: "10+", label: "Third-party API integrations" },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  workType: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Senior Full Stack Developer",
    company: "Natera",
    location: "United States",
    workType: "Remote",
    start: "May 2022",
    end: "Oct 2026",
    summary:
      "Led delivery of cloud-native platforms for a healthcare company working in a regulated environment.",
    highlights: [
      "Led a team of 5 engineers building a microservice-based SaaS platform that integrates 10+ third-party APIs (payments, email, CRM) using Node.js, TypeScript and Python.",
      "Developed large-scale web applications with React, Next.js, TypeScript and Ruby on Rails, shipping production features used by 100,000+ users.",
      "Designed GraphQL and REST APIs that serve multiple front-end applications.",
      "Raised test coverage above 90% with RSpec, Vitest and Playwright, and built background processing with Sidekiq and Redis.",
      "Worked with engineers on AWS Lambda, API Gateway, ECS, S3 and event-driven integrations, with CI/CD through Azure DevOps.",
      "Mentored engineers and took part in sprint planning, architecture reviews and production incident response.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Python", "Ruby on Rails", "GraphQL", "AWS", "Redis"],
  },
  {
    role: "Senior Full Stack Engineer",
    company: "Omnicell",
    location: "United States",
    workType: "Remote",
    start: "Feb 2020",
    end: "Apr 2022",
    summary:
      "Built customer-facing applications and backend services for a healthcare technology company.",
    highlights: [
      "Built customer-facing applications using React, Next.js, TypeScript, Node.js, Django and PostgreSQL.",
      "Developed authentication and authorization with JWT and OAuth, plus secure service-to-service communication.",
      "Optimized SQL queries, indexes and stored procedures, cutting response times by 40%.",
      "Developed serverless workloads with AWS Lambda and Amazon RDS using event-driven processing patterns.",
      "Built real-time tracking applications with NestJS, TypeScript and Firebase.",
      "Wrote unit, integration and end-to-end tests, reviewed code and mentored junior developers.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "Django", "Go", "PostgreSQL", "AWS Lambda"],
  },
  {
    role: "Full Stack Developer",
    company: "Accenture",
    location: "Brazil",
    workType: "Hybrid",
    start: "Feb 2018",
    end: "Feb 2020",
    summary:
      "Delivered enterprise web applications, integrations and data workflows for large clients.",
    highlights: [
      "Developed enterprise web applications with React and Angular on top of Python, Java Spring Boot and .NET services.",
      "Migrated legacy backend services to modular Python FastAPI microservices, improving maintainability.",
      "Built and optimized Snowflake data warehouse queries and data processing for enterprise analytics.",
      "Automated data collection and integration workflows with Node.js and Python.",
      "Turned Figma designs into responsive, reusable UI components and contributed to CI/CD automation.",
    ],
    stack: ["React", "Angular", "Python", "FastAPI", "Spring Boot", ".NET", "Snowflake", "SQL"],
  },
  {
    role: "Software Engineer",
    company: "Invillia",
    location: "Brazil",
    workType: "Onsite",
    start: "Mar 2015",
    end: "Dec 2017",
    summary: "Built enterprise web and mobile applications and the APIs behind them.",
    highlights: [
      "Developed backend services and RESTful APIs using Node.js and Go, with React front ends.",
      "Built reusable React components and improved responsive design, performance, accessibility and SEO.",
      "Optimized PostgreSQL queries and indexes to speed up data retrieval.",
      "Contributed to legacy modernization, architecture discussions, peer reviews and knowledge sharing.",
    ],
    stack: ["Node.js", "Go", "React", "PostgreSQL", "REST APIs"],
  },
];

export type Highlight = {
  metric: string;
  title: string;
  description: string;
  context: string;
  tags: string[];
};

export const highlights: Highlight[] = [
  {
    metric: "10+ APIs",
    title: "Microservice SaaS platform",
    description:
      "Led a five-person team building a microservice-based SaaS platform that ties together payments, email and CRM providers, with documented patterns for scaling and maintenance.",
    context: "Natera",
    tags: ["Node.js", "TypeScript", "Python", "Microservices"],
  },
  {
    metric: "90%+",
    title: "Test coverage overhaul",
    description:
      "Raised automated test coverage above 90% across back end and front end with RSpec, Vitest and Playwright, so releases became routine instead of risky.",
    context: "Natera",
    tags: ["RSpec", "Vitest", "Playwright", "CI/CD"],
  },
  {
    metric: "−40%",
    title: "Database performance tuning",
    description:
      "Reworked SQL queries, indexing strategies and stored procedures on high-volume PostgreSQL workloads, cutting API response times by 40%.",
    context: "Omnicell",
    tags: ["PostgreSQL", "SQL", "Performance"],
  },
  {
    metric: "Serverless",
    title: "Event-driven AWS services",
    description:
      "Built cloud-native backend services on AWS Lambda and Amazon RDS using event-driven processing, with monitoring and logging for production reliability.",
    context: "Omnicell",
    tags: ["AWS Lambda", "RDS", "S3", "CloudWatch"],
  },
  {
    metric: "Legacy → Modern",
    title: "FastAPI modernization",
    description:
      "Migrated legacy backend functionality to modular Python FastAPI microservices, making the APIs easier to maintain, test and extend.",
    context: "Accenture",
    tags: ["Python", "FastAPI", "Microservices"],
  },
  {
    metric: "AI-assisted",
    title: "LLM applications & workflows",
    description:
      "Hands-on with LLM integrations, retrieval-augmented generation, AI agents and tool calling, and daily use of Claude Code and Cursor to ship faster with rigorous review.",
    context: "Ongoing",
    tags: ["LangChain", "RAG", "AI Agents", "OpenAI API"],
  },
];

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Angular", "Vue.js", "Redux", "Material UI", "HTML5", "CSS3 / SCSS"],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "NestJS", "Python", "Django", "FastAPI", "Flask", "Ruby on Rails", "C# / .NET", "ASP.NET Core", "Go", "Java / Spring Boot", "GraphQL", "REST APIs", "Microservices"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS Lambda", "API Gateway", "ECS / Fargate", "S3", "DynamoDB", "SQS / SNS", "EventBridge", "CloudWatch", "Microsoft Azure", "Docker", "Kubernetes", "Azure DevOps", "CI/CD", "Infrastructure as Code"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis", "Snowflake", "Neo4j", "Query Optimization"],
  },
  {
    title: "AI & LLM Engineering",
    skills: ["LLM Applications", "RAG", "AI Agents", "Tool Calling", "LangChain", "OpenAI API", "Claude Code", "Cursor", "GitHub Copilot"],
  },
  {
    title: "Testing & Quality",
    skills: ["Playwright", "Cypress", "Vitest", "Jest", "PyTest", "RSpec", "JUnit", "Code Review", "Agile / Scrum"],
  },
];

export const education = {
  degree: "Bachelor's Degree in Computer Science",
  school: "The University of Texas at Dallas",
  location: "Texas, United States",
  period: "2010 – 2014",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Impact" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
