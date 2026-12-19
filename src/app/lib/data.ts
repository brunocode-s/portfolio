export interface Project {
  id: string;
  title: string;
  kind: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}
export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  description: string[];
  technologies: string[];
}
export interface Skill {
  category: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    id: "0",
    kind: "Mobile app",
    title: "Chord (formerly Tripplex)",
    description:
      "Mobile payments app, rebuilt from a stale React Native CLI codebase in Expo. OTP sign-up and sign-in with Face ID, phone and BVN verification, wallet top-up by virtual account or card, scheduled bill payments, group payment pools and push notifications. Redesigned from the old Tripplex app and renamed Chord; the new design is currently being rolled out.",
    technologies: ["React Native", "Expo Router", "TypeScript", "Redux Toolkit", "Firebase", "EAS", "Sentry"],
  },
  {
    id: "1",
    kind: "Web app",
    title: "Secure Voting System",
    description:
      "Full-stack e-voting platform with layered voter verification (email, NIN and WebAuthn biometrics), machine-learning fraud detection, optional blockchain vote recording, and an admin dashboard with live results and audit logs.",
    technologies: [
      "React",
      "Vite",
      "styled-components",
      "Flask",
      "PostgreSQL",
      "scikit-learn",
      "WebAuthn",
      "web3.py",
    ],
    githubUrl: "https://github.com/brunocode-s/voting-frontend.git",
    liveUrl: "https://voting-frontend-mauve.vercel.app/",
  },
  {
    id: "2",
    kind: "Website",
    title: "MILAGBA.INC - Music Releases & Picks Site",
    description:
      "Music site for sharing song picks and promoting releases, with countdowns and preview clips for upcoming tracks, embedded players once released, and a private admin area to manage all content without touching the code.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "Firestore",
      "Vercel",
    ],
    githubUrl: "https://github.com/brunocode-s/milagba.inc.git",
    liveUrl: "https://milagbainc-8a2e-eight.vercel.app",
  },
  {
    id: "3",
    kind: "Web app · ML",
    title: "Tesla Tweet Sentiment Analyzer",
    description:
      "Hybrid ML sentiment analysis app combining VADER and Logistic Regression (TF-IDF), with an interactive React dashboard, file upload, visual analytics and Excel report export. Freelance client project.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "NLTK",
      "scikit-learn",
      "pandas",
    ],
  },
  {
    id: "4",
    kind: "Mobile app",
    title: "MHike - Cross-Platform Hiking Tracker",
    description:
      "Mobile app for an international client to log hikes, track statistics and manage observations, with full CRUD through a SQLite database service.",
    technologies: [".NET MAUI", "C#", "SQLite"],
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Tripplex Technologies",
    position: "Frontend Developer",
    duration: "Mar 2026 - Present",
    description: [
      "Rebuilt the Chord mobile app in Expo and React Native, replacing a stale React Native CLI codebase.",
      "Building the frontend of Loftspace, including the business dashboard used by hosts and the guest-facing app.",
      "Implemented core dashboard features including menu management, order tracking, inventory, and billing/subscriptions.",
      "Building responsive, reusable UI components and integrating them with backend REST APIs.",
      "Integrated S3 presigned URL uploads and built data visualizations with Recharts.",
    ],
    technologies: ["Next.js", "Redux Toolkit", "Tailwind CSS", "Recharts", "Expo"],
  },
  {
    id: "2",
    company: "DigitalFigures, Ibadan, Nigeria",
    position: "Frontend Developer Intern",
    duration: "Jan 2025 - Present",
    description: [
      "Contributing to frontend development of an education web application and other client-facing products.",
      "Collaborating with the product team on UI implementation, component architecture, and performance optimisation in an agile environment.",
    ],
    technologies: ["React", "TypeScript"],
  },
  {
    id: "3",
    company: "Self-employed, Remote",
    position: "Freelance Frontend Developer",
    duration: "2025",
    description: [
      "Designed and delivered multiple client websites and web applications, managing projects end-to-end from requirements to deployment.",
      "Built MHike, a cross-platform mobile hiking tracker, and the Tesla Tweet Sentiment Analyzer for international clients.",
      "Kept direct client communication, delivering projects on time and within scope.",
    ],
    technologies: ["React", "Python", ".NET MAUI"],
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Federal University of Oye-Ekiti (FUOYE)",
  details: [
    "Coursework: Data Structures & Algorithms, Software Engineering, Web Development, Database Systems",
  ],
};

export const skills: Skill[] = [
  {
    category: "Frontend",
    technologies: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "styled-components",
    ],
  },
  {
    category: "Mobile",
    technologies: ["React Native", "Expo", "Expo Router", "EAS Build & Update", ".NET MAUI", "Face ID auth"],
  },
  {
    category: "Backend & Data",
    technologies: [
      "Python",
      "FastAPI",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    category: "Tools & Other",
    technologies: ["Git", "GitHub", "VS Code", "Figma", "REST APIs", "Vercel", "Sentry", "Firebase"],
  },
];
