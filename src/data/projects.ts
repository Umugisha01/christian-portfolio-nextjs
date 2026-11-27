export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  features: string[];
  contribution: string[];
  repository?: string;
  status: "documented" | "needs-review";
  note?: string;
  visual: "event" | "inventory" | "reporting";
};

export const projects: Project[] = [
  {
    slug: "rwanda-eventhub",
    number: "01",
    title: "Rwanda EventHub",
    category: "Event technology",
    year: "Project work",
    summary: "An event management and ticketing platform for event creation, ticket purchasing, visual seat selection and ticket validation.",
    role: "Backend Developer",
    stack: ["C#", "ASP.NET Core", "PostgreSQL", "React"],
    features: [
      "Event creation and management",
      "Ticket selling and purchasing workflows",
      "Visual seat mapping and selection",
      "Ticket scanning and validation",
      "Management dashboard",
      "RESTful API architecture"
    ],
    contribution: [
      "Developed backend functionality and API workflows.",
      "Contributed to database integration and application architecture.",
      "Worked across frontend and backend boundaries to support the event experience."
    ],
    repository: "https://github.com/Umugisha01/EventManagementSystem",
    status: "documented",
    visual: "event"
  },
  {
    slug: "su-connect",
    number: "02",
    title: "SU Connect",
    category: "AI & organizational technology",
    year: "Final-year project",
    summary: "An AI-assisted reporting and organizational support platform designed to improve digital reporting and information management.",
    role: "Full-Stack Developer",
    stack: ["Django", "React", "PostgreSQL", "Ollama"],
    features: [
      "Digital report submission",
      "AI-assisted report summarization",
      "Automated insights generation",
      "Support request management",
      "Organizational reporting dashboards",
      "Local AI model integration"
    ],
    contribution: [
      "Designed and developed features for structured digital reporting.",
      "Integrated AI capabilities into organizational reporting workflows.",
      "Worked on the application experience and data-backed reporting functionality."
    ],
    repository: "https://github.com/Umugisha01/SU-Final",
    status: "needs-review",
    note: "The uploaded CV lists Django, React, PostgreSQL and Ollama. Earlier project discussions also described a Spring Boot and Gemini implementation. Confirm the final deployed architecture before publishing this case study.",
    visual: "reporting"
  },
  {
    slug: "bravo-os",
    number: "03",
    title: "Bravo OS",
    category: "Business technology",
    year: "Project work",
    summary: "An inventory and branch management system designed to help businesses monitor stock, track product expiration and gain operational insights.",
    role: "Full-Stack Developer",
    stack: ["Django", "React", "PostgreSQL", "Gemini AI API"],
    features: [
      "Inventory and branch management",
      "Stock monitoring",
      "Product expiry tracking",
      "Automated alerts and notifications",
      "AI-assisted business insights",
      "Business management dashboard"
    ],
    contribution: [
      "Built application features for inventory and branch workflows.",
      "Worked with structured data and stock-monitoring functionality.",
      "Integrated AI-assisted insights into the business application."
    ],
    status: "needs-review",
    note: "The uploaded CV does not include a public repository URL. Add the verified repository and real screenshots before launch.",
    visual: "inventory"
  }
];
