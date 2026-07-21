export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SKILL_GROUPS = [
  { label: "Languages", items: ["Java", "C++", "Python"] },
  { label: "Frontend", items: ["React JS", "HTML5", "CSS3", "JavaScript"] },
  { label: "Backend", items: ["Spring Boot", "REST APIs", "Java"] },
  { label: "Database", items: ["SQL", "H2", "PostgreSQL (basics)"] },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"] },
];

export const PROJECTS = [
  {
    name: "CareerConnect",
    tagline: "Job Finder & Application Tracker",
    year: "2025",
    stack: "React JS · JavaScript · React Router · REST API · LocalStorage",
    points: [
      "Responsive job portal with search, filtering, and application tracking.",
      "Protected routes via React Router, wired for live REST API data.",
      "Reusable components — JobCard, Navbar, Dashboard — mobile-first.",
    ],
  },
  {
    name: "Job Listings REST API",
    tagline: "Backend Service",
    year: "2026",
    stack: "Spring Boot · Java · Spring Data JPA · H2 · REST API",
    points: [
      "Layered architecture — Controller → Service → Repository — full CRUD.",
      "Spring Data JPA over H2, built with @RestController / @Service / @Repository.",
      "Built as CareerConnect's backend, replacing LocalStorage with a live API.",
    ],
  },
];

export const CERTS = [
  {
    name: "Introduction to Java Spring Framework 101",
    issuer: "Simplilearn SkillUp",
    date: "Feb 2026",
  },
  {
    name: "Skyscanner Front-End Software Engineering",
    issuer: "Forage",
    date: "Jun 2026",
  },
  {
    name: "Web Development Certification",
    issuer: "Udemy",
    date: "",
  },
];

export const EDUCATION = {
  degree: "B.Tech — Computer Science & Engineering",
  school: "Vignan Institute of Information Technology, Andhra Pradesh",
  year: "2026",
};

export const CONTACT = {
  email: "jithendardas20@gmail.com",
  phone: "+91 8106235226",
  linkedin: "jithendar-das-nethala",
  linkedinUrl: "https://linkedin.com/in/jithendar-das-nethala",
  github: "Jithendar-das",
  githubUrl: "https://github.com/Jithendar-das",
  location: "Sakhinetipalli, Andhra Pradesh",
};

export const EXPERIENCE = {
  title: "Web Development Intern",
  company: "SkillCraft Technology · Remote · Jul 2026 — Present",
  points: [
    "Building web projects applying React JS and JavaScript in a structured internship focused on real-world development.",
    "Practising version control with Git and GitHub in a collaborative workflow.",
  ],
};
