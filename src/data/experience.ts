export type ExperienceItem = {
  company: string;
  position: string;
  dates: string;
  description: string;
  skills: string[];
  website?: string;
  highlights?: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "KaalaCoat",
    position: "Lead Developer · Current",
    dates: "LAW EDUCATION PLATFORM",
    description: "Currently leading development of a platform that makes Indian law easier for students to follow. KaalaCoat brings legal updates, explanatory articles, court judgments, and lectures into one learning experience, with a broader aim of helping students build practical experience and career pathways.",
    skills: ["React", "Vite", "TypeScript", "Express", "Prisma", "MySQL"],
    highlights: [
      "Students can browse published lectures, articles, judgments, and legal updates, with search and pagination.",
      "Accounts support sign-in and saved bookmarks for learning content.",
      "Role-gated editorial APIs let editors and admins create, review, and publish content.",
    ],
  },
  {
    company: "IUK International Admissions",
    position: "Admissions website",
    dates: "STUDENT RECRUITMENT",
    description: "A static-first recruitment and admissions assistance site for prospective students in India considering study in Kyrgyzstan. It presents study information and collects structured inquiries through a Node.js service connected to Supabase.",
    skills: ["JavaScript", "HTML5", "CSS3", "Node.js", "Supabase", "PostgreSQL"],
    highlights: [
      "The inquiry form gathers study preferences, contact details, and consent, then validates the submission on the server.",
      "The backend applies same-origin checks and rate limits before sending valid leads to Supabase.",
      "The Supabase service key stays on the server; the browser never receives it.",
    ],
  },
  {
    company: "RoadFix · Pothole Monitoring",
    position: "AI road-safety project",
    dates: "DETECT → REPAIR → VERIFY",
    description: "An AI-assisted road monitoring workflow that detects potholes from images, video, or a live camera, scores their severity, and helps coordinate repairs. GPS-based reports feed a map and hotspot view; after a repair, an uploaded proof photo is checked again before the issue can be marked verified.",
    skills: ["Python", "Flask", "YOLO", "SQLite", "Leaflet", "ReportLab"],
    website: "https://pothole-management-system-showcase.onrender.com/",
    highlights: [
      "YOLO detections include confidence and estimated dimensions; repeated reports within 15 metres can be deduplicated.",
      "Severity, repair priority, and road-health scores help teams sort reports and identify high-risk hotspots.",
      "Work orders assign repairs to field officers, and an AI recheck of the after-photo records verification results.",
      "GIS maps, citizen reports, and PDF/CSV exports bring the monitoring workflow together.",
    ],
  },
];
