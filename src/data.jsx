import { nanoid } from "nanoid";
import {
  FaJava,
  FaReact,
  FaPython,
  FaAws,
  FaDatabase,
  FaJs,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

// Navigation: anchor targets must match section ids (e.g. #skills -> id="skills")
export const links = [
  { id: nanoid(), href: "#home", text: "home" },
  { id: nanoid(), href: "#skills", text: "skills" },
  { id: nanoid(), href: "#about", text: "about" },
  { id: nanoid(), href: "#projects", text: "projects" },
];



// Skills: strictly matching requested tech stack
export const skills = [
  {
    id: nanoid(),
    title: "Java & Spring Boot",
    icon: <SiSpringboot className="h-16 w-16 text-emerald-500" />,
    text: "Expertise in Java development with a strong focus on the Spring Boot framework for building robust enterprise backends.",
  },
  {
    id: nanoid(),
    title: "Python",
    icon: <FaPython className="h-16 w-16 text-emerald-500" />,
    text: "Proficient in Python for backend services, scripting, and data-driven applications.",
  },
  {
    id: nanoid(),
    title: "React & JavaScript",
    icon: <FaReact className="h-16 w-16 text-emerald-500" />,
    text: "Building dynamic, component-driven frontend applications using React and modern JavaScript.",
  },
  {
    id: nanoid(),
    title: "AWS Certified Cloud",
    icon: <FaAws className="h-16 w-16 text-emerald-500" />,
    text: "AWS Certified professional, capable of architecting, deploying, and managing scalable cloud infrastructure.",
  },
  {
    id: nanoid(),
    title: "SQL Databases",
    icon: <FaDatabase className="h-16 w-16 text-emerald-500" />,
    text: "Strong command of SQL for database design, querying, and optimization.",
  },
  {
    id: nanoid(),
    title: "HTML / CSS",
    icon: <FaHtml5 className="h-16 w-16 text-emerald-500" />,
    text: "Solid foundation in core web technologies for structuring and styling responsive user interfaces.",
  },
];

// Projects: img/url/github are strings; consumed by ProjectsCard
export const projects = [
  {
    id: nanoid(),
    emoji: '⭐',
    bgColor: 'bg-emerald-50',
    url: 'https://starpath.co.za',
    github: 'https://github.com/leeroy-chakanyuka/starpath',
    title: 'StarPath',
    text: 'AI-powered adaptive study platform that traces learning gaps upstream',
    featured: true,
    details: {
      description: `A good tutor doesn't just know the subject. They hold two things in their head at once: the material, and how this specific person understands it. Most study tools only do one of those. StarPath is my attempt to build the other half.

StarPath runs on a loop: embeddings map what a student has studied and how concepts connect; ML models track where reasoning starts to slip; GenAI adapts what gets taught next in real time. The core bet: when someone misses a question, the actual problem is usually a step or two upstream. Instead of repeating the same question, StarPath traces the chain back to where it actually broke and rebuilds from there.

Ran closed beta with ~200 students at CPUT: 28 signups, 252 decks, and 10,375 questions generated. Took that feedback and rebuilt the experience around it for v1, launching publicly in August 2026.`,
      features: [
        'RAG pipeline (PostgreSQL + pgvector on GCP) that ingests and chunks source documents, embeds them in parallel, and grounds generation in a student\'s own material',
        'Custom adaptive review engine built on FSRS, extended to handle five card types (MCQ, true/false, fill-in-the-blank, explain-it-back, case study), each with its own scoring logic',
        'Four distinct study modes: MXQ (explained multiple-choice), Classic (tuned flashcards), Learn (teaches from source material), and Apply (explain it back, self-score against a rubric)',
        'Two-pass exam-generation pipeline that assembles full practice exams from a weighted question pool',
        'Summarizer that picks its own structure per source instead of filling a fixed template',
        'Social/habit layer: streaks, friend leaderboards, and a community library alongside each student\'s private one',
      ],
      techStack: [
        'Spring Boot',
        'React / TypeScript',
        'PostgreSQL (pgvector)',
        'Google Cloud (Cloud Run, Cloud SQL)',
        'Gemini 2.5 Flash-Lite'
      ],
      traction: '28 signups · 252 decks · 10,375 questions generated · launching Aug 2026',
    },
  },
  {
    id: nanoid(),
    emoji: "💻",
    bgColor: "bg-blue-100",
    url: "https://github.com/leeroy-chakanyuka/C-IDE",
    github: "https://github.com/leeroy-chakanyuka/C-IDE",
    title: "C-IDE: Java IDE",
    text: "A lightweight, extensible Integrated Development Environment built with Java Swing focusing on performance and customization.",
    details: {
      description:
        "C-IDE is a custom-built, lightweight Java IDE focusing on simplicity and performance. It features a tabbed text editor with syntax highlighting, a dynamic file tree explorer, and integrated code execution capabilities.",
      features: [
        "Tabbed code editor with RSyntaxTextArea syntax highlighting",
        "Dynamic sidebar file and folder explorer",
        "Integrated code compilation and execution for Java and HTML",
        "Custom onboarding workflow and configuration management",
        "Modular architecture separating UI, menus, and execution logic",
      ],
      techStack: ["Java", "Java Swing", "RSyntaxTextArea", "Desktop API"],
    },
  },
  {
    id: nanoid(),
    emoji: "📒",
    bgColor: "bg-yellow-100",
    url: "https://github.com/leeroy-chakanyuka/contact",
    github: "https://github.com/leeroy-chakanyuka/contact",
    title: "Contact Management API",
    text: "A robust RESTful API built with Java and Spring Boot for managing professional contacts.",
    details: {
      description:
        "A comprehensive backend solution designed for high-performance contact management. The API supports full CRUD operations and efficient data retrieval through paginated requests.",
      features: [
        "Full CRUD operations for contact management",
        "Paginated search results for optimized performance",
        "Secure profile image upload and retrieval",
        "Automated file storage system",
      ],
      techStack: ["Java", "Spring Boot", "Maven", "REST API"],
    },
  },
  {
    id: nanoid(),
    emoji: "🌍",
    bgColor: "bg-green-100",
    url: "https://github.com/leeroy-chakanyuka/worldwise",
    github: "https://github.com/leeroy-chakanyuka/worldwise",
    title: "WorldWise",
    text: "A travel tracking application that logs your adventures on an interactive map.",
    details: {
      description:
        "WorldWise allows users to keep track of their travels by pinning locations on a map. It features a robust frontend architecture for state management and API integration.",
      features: [
        "Interactive map integration with Geolocation API",
        "Trip logging with notes and dates",
        "City and Country list management",
        "Optimized routing and data fetching",
      ],
      techStack: ["React", "React Router", "Context API", "CSS Modules"],
    },
  },
  {
    id: nanoid(),
    emoji: "🍿",
    bgColor: "bg-red-100",
    url: "https://github.com/leeroy-chakanyuka/07-usepopcorn",
    github: "https://github.com/leeroy-chakanyuka/07-usepopcorn",
    title: "usePopcorn",
    text: "A React application for discovering movies, viewing details, and tracking your personal Watched List.",
    details: {
      description:
        "A comprehensive movie discovery and tracking application that interacts with the OMDb API and persists data locally. It features real-time search, detailed movie metadata, and a personal Watched List with user ratings and statistics.",
      features: [
        "Real-time movie search via OMDb API",
        "Detailed movie metadata (Plot, Cast, Ratings, etc.)",
        "Personal Watched List management with star ratings",
        "Local storage persistence for watched history",
        "Dashboard with viewing statistics",
      ],
      techStack: ["React", "Custom Hooks", "OMDb API", "Local Storage", "CSS"],
    },
  },
  {
    id: nanoid(),
    emoji: "🏦",
    bgColor: "bg-emerald-100",
    url: "https://github.com/leeroy-chakanyuka/bankist",
    github: "https://github.com/leeroy-chakanyuka/bankist",
    title: "Bankist Application",
    text: "A minimalist online banking dashboard focusing on DOM manipulation and user interaction logic.",
    details: {
      description:
        "A simulation of an online banking interface. This project focuses on complex DOM manipulation, user session management, and implementing logic for financial transactions.",
      features: [
        "Fund transfers between accounts",
        "Loan request processing algorithm",
        "Account closure simulation",
        "Automatic logout timers and inactivity checks",
        "Internationalization of numbers and dates",
      ],
      techStack: ["JavaScript", "DOM API", "HTML5", "CSS3"],
    },
  },
  {
    id: nanoid(),
    emoji: "👾",
    bgColor: "bg-indigo-100",
    url: "https://github.com/leeroy-chakanyuka/PACMAN",
    github: "https://github.com/leeroy-chakanyuka/PACMAN",
    title: "PACMAN",
    text: "A classic arcade game recreation built with Java, focusing on game loop logic and object-oriented design.",
    details: {
      description:
        "A faithful recreation of the classic Pacman game. This project demonstrates strong understanding of game development loops, collision detection, and entity management in Java.",
      features: [
        "Classic Pacman gameplay mechanics",
        "Ghost AI pathfinding algorithms",
        "Score tracking and level progression",
        "Smooth rendering and input handling",
      ],
      techStack: ["Java", "AWT/Swing", "Game Loop", "OOP"],
    },
  },
];

export const featuredProject = projects.find(p => p.featured === true);
export const otherProjects = projects.filter(p => p.featured !== true);
