// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  firstName: "jayre",
  fullName: "Jan Peter Reillo",
  initials: "JP",
  location: "General Santos, PH",
  email: "reillojan@gmail.com",
  photo: "/img/profile.png",
  available: false,
  availability: "Not available for work",
  roles: ["full stack developer", "backend developer", "assistant programming head",],
  intro:
    "Full Stack developer in General Santos, PH. I build websites and apps from concept to deployment with React, Typescript, Next.js and Laravel, and design them in Figma first.",
  github: "j4yre25",
  socials: [
    { label: "github", url: "https://github.com/j4yre25" },
    { label: "linkedin", url: "https://www.linkedin.com/in/jan-peter-reillo-3114281a9/" },
    { label: "facebook", url: "https://www.facebook.com/prkrptrb/" },
  ],
};

export const about = {
  paragraphs: [
    "I'm currently an <b>Assistant Programming Head</b> at <a href=\"starbright.com.ph\" target=\"_blank\" rel=\"noopener noreferrer\">Starbright Office Depot</a>. Before that I designed and built for the web at Nolt, and represented my region as a <b>Web Technologies</b> competitor at WorldSkills PNSC 2024.",
    "I studied Computer Science at STI College General Santos, where I found my two loves: design and the logic puzzle of code. Off the screen you'll find me swimming, lifting, walking outside or sipping matcha.",
  ],
  stats: [
    { value: 4, suffix: "+", label: "years building for the web" },
    { value: 2, label: "shipped client projects" },
    { value: 1, label: "national skills competition" },
  ],
};

export const stack = [
  { group: "Frontend", items: ["React", "TypeScript", "Next.js"] },
  { group: "Backend", items: ["Laravel", "MySQL", "PHP", "PostgreSQL", "HANA"] },
  { group: "CMS & Commerce", items: ["WordPress", "Shopify"] },
  { group: "Design", items: ["Figma"] },
  { group: "Enterprise", items: ["SAP", "RMS"] },
];

// TODO: replace the bullet points with your own wording and results.
export const experience = [
  {
    company: "Starbright Office Depot",
    title: "Assistant Programming Head",
    url: "https://starbright.com.ph",
    duration: "June 2026 - Present",
    points: [
      "Leading the programming team in developing and maintaining internal systems.",
      "Currently Building the B2B and B2C of the company's e-commerce platform.",
      "Currently assisting on establishing the company's SAP for migrating from RMS to SAP.",
    ],
  },
  {
    company: "Azpire Advisory",
    title: "IT Specialist",
    url: "https://azpireadvisory.com",
    duration: "2025 — 2026",
    points: [
      "Restructured and redesigned the company website on WordPress.",
      "Set up on-page SEO to improve search visibility.",
      "Maintain the site and the team's day-to-day IT needs.",
    ],
  },
  {
    company: "Different Foreign Clients",
    title: "Freelance Graphic Designer & Web Developer",
    duration: "2023 — 2026",
    points: [
      "Designed graphics and web pages for the brand.",
      "Built and updated site features from design to deployment.",
    ],
  },
  {
    company: "WorldSkills PNSC",
    title: "Web Technologies Competitor",
    url: "https://worldskillsasean2025.com/news/2024pnsc/",
    duration: "Aug 2024",
    points: [
      "Competed in the Web Technologies category of the Philippine National Skills Competition.",
      "Designed and built web projects against the clock under competition rules.",
    ],
  },
];

// featured: true shows the project in the home page carousel.
// Every project appears on the /projects page.
export const projects = [
  {
    title: "Azpire Advisory",
    category: "Client · WordPress",
    year: "2025",
    desc: "Restructure, redesign and SEO setup for a client's advisory firm website.",
    tech: "WordPress, SEO, Redesign",
    open: "https://azpireadvisory.com/",
    image: "/img/azpireadvisory.jpg",
    featured: true,
  },
  {
    title: "Pathway",
    category: "Thesis · Full-stack",
    year: "2025",
    desc: "Thesis project where I was the full-stack developer, owning both the front-end design and the back-end implementation.",
    tech: "Full-stack, UI Design",
    open: "https://pathwayph.com",
    image: "/img/pathway.jpg",
    featured: true,
  },
  {
    title: "Nolt",
    category: "Work · Design",
    year: "2024",
    desc: "Graphic design and web development work for the Nolt brand.",
    tech: "Design, Web Development",
    open: "https://nolt.com",
    image: "/img/nolt.png",
    featured: true,
  },
  {
    title: "Portfolio v2",
    category: "Personal · React",
    year: "2026",
    desc: "This site. A single-page portfolio rebuilt with React and Vite.",
    tech: "React, Vite, Bootstrap, MUI",
    github: "https://github.com/j4yre25",
  },
];

export const recommendations = [
  {
    quote:
      "He took the time to understand our business needs and translated them into a user-friendly website that looks great and functions smoothly. His expertise in WordPress and development made the entire process seamless.",
    name: "Jen Nadado",
    role: "Founder of Azpire Advisory",
  },
];

// Home page sections, in order. Used by the navbar, side nav and ⌘K palette.
export const sections = [
  { id: "intro", label: "home" },
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "stack", label: "stack" },
  { id: "github", label: "github" },
  { id: "contact", label: "contact" },
];
