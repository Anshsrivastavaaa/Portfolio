// Portfolio content from Ansh's resume and project repositories.
export const profile = {
  "name": "Ansh Srivastava",
  "title": "AI & Data Science Student · Web Developer",
  "location": "Pune, India",
  "email": "ansh5678sri@gmail.com",
  "github": "https://github.com/Anshsrivastavaaa",
  "linkedin": "https://linkedin.com/in/anshsrivastxv",
  "education": "Bachelor of Engineering in Artificial Intelligence and Data Science, Dr. D. Y. Patil Institute of Technology, Pune. Expected 2028. CGPA 8.48/10 through Semester IV.",
  "bio": "Studying Artificial Intelligence and Data Science at Dr. D. Y. Patil Institute of Technology, Pune. I build web applications and explore machine learning, NLP and practical data problems.",
  "skills": [
    "Python",
    "SQL",
    "C++",
    "C",
    "JavaScript",
    "TypeScript",
    "Java",
    "Gemini API",
    "scikit-learn",
    "pandas",
    "NumPy",
    "Matplotlib",
    "Node.js",
    "Express.js",
    "React",
    "Next.js",
    "Git",
    "GitHub",
    "Postman",
    "Vercel",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "DSA",
    "OOP",
    "DBMS",
    "SDLC",
    "Edge-case testing"
  ],
  "activities": [
    "Solved 100+ DSA problems in C++ on LeetCode.",
    "Served on the technical team for ZION, the annual tech fest at Dr. D. Y. Patil Institute of Technology."
  ],
  "experience": [
    {
      "company": "Kalki Foundation",
      "role": "Volunteer Web Developer",
      "period": "Sep – Dec 2025",
      "location": "Built and maintained the foundation website and handled content updates for non-technical staff.",
      "badge": "volunteer"
    }
  ]
};

export interface Project {
  id: number;
  icon: string;
  name: string;
  shortName?: string;
  context: string;
  description: string;
  highlights: { title: string; text: string }[];
  contribution: string;
  techs: string[];
  github: string;
  privateRepo?: boolean;
  live?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    icon: "🚆",
    name: "RailFlow Optimizer",
    context: "Railway traffic control · Aug – Sep 2025",
    description: "A decision support prototype for Indian Railways section controllers. It helps them compare options when delays or track closures put trains in competition for the same route.",
    highlights: [
      {
        title: "Network dashboard",
        text: "Controllers can compare punctuality, average delay, throughput and track use, then check individual train priorities, locations and next stops. The dashboard uses sample data.",
      },
      {
        title: "What-if simulations",
        text: "Eight scenarios cover events such as an engine failure or a reroute. Genkit sends the scenario, performance data and goals to an AI model for up to three suggested actions and a short explanation.",
      },
      {
        title: "Disruption planning",
        text: "Controllers can log incidents and request a revised schedule for review. An audit view displays examples of controller overrides alongside system recommendations.",
      },
    ],
    contribution: "I led a five-person hackathon team and integrated Gemini to suggest which train should take priority during a scheduling conflict.",
    techs: ["Next.js", "TypeScript", "Genkit", "Gemini API", "Recharts", "Tailwind CSS", "Zod"],
    github: "https://github.com/Anshsrivastavaaa/Railways",
  },
  {
    id: 2,
    icon: "🔎",
    name: "Business Entity Resolution",
    shortName: "Amazon ML",
    context: "Amazon ML Challenge · 2026",
    description: "A data matching project that identifies records for the same business across three sources, even when the names and addresses differ.",
    highlights: [
      {
        title: "Comparing records",
        text: "The pipeline keeps the original text and creates comparison copies with consistent Unicode, capitalization and spacing. A second copy handles punctuation differences.",
      },
      {
        title: "Measuring name agreement",
        text: "Across 50,000 known matches from sources 1 and 2, exact name agreement rose from 4.76% to 15.55% after Unicode normalization and to 21.34% with punctuation handling.",
      },
      {
        title: "Avoiding false matches",
        text: "Removing legal suffixes made some unrelated companies look identical. The challenge’s F₀.₅ metric favors precision, so the matching strategy combines name and address evidence and excludes empty keys.",
      },
    ],
    contribution: "I explored seven datasets totaling 2.5 GB during a three-day hackathon. I tested name normalization methods, inspected false matches and kept legal suffixes as a separate signal.",
    techs: ["Python", "pandas", "NumPy", "RapidFuzz", "Levenshtein distance", "Jaccard similarity"],
    github: "https://github.com/Anshsrivastavaaa/Amazon-ML",
  },
  {
    id: 3,
    icon: "📅",
    name: "Let's Bunk",
    context: "Student attendance planner · Mar 2026 – Present",
    description: "An attendance calculator that tells students how many lectures they can miss or need to attend to finish the semester at 75%.",
    highlights: [
      {
        title: "Semester planning",
        text: "Students enter semester dates, working days and a timetable. The calculator accounts for Indian public holidays and converts lab sessions to their lecture equivalents.",
      },
      {
        title: "Exact or estimated attendance",
        text: "Students can enter a percentage or a range. For a range such as 70–75%, the calculator uses 70% so an optimistic estimate won’t inflate the number of classes they can miss.",
      },
      {
        title: "Recovery plan",
        text: "Below 75%, students see the lectures and days they need to attend. If the target is out of reach, the app shows the best percentage possible with perfect attendance from today.",
      },
    ],
    contribution: "I built and deployed the site and its REST API, automated holiday parsing, and fixed a lab-day counting error with edge-case tests. Vercel Speed Insights recorded a Real Experience Score of 91/100.",
    techs: ["JavaScript", "HTML5", "Tailwind CSS", "Node.js", "Express.js", "Vercel"],
    github: "https://github.com/Anshsrivastavaaa/lets-bunk",
    privateRepo: true,
    live: "https://letsbunk.me/",
  },
  {
    id: 4,
    icon: "🏫",
    name: "EduNeev",
    context: "School management system · Nov 2025 – Feb 2026",
    description: "A school administration platform for government and public schools. Teachers, principals, administrators and parents each have a dashboard for their day-to-day tasks.",
    highlights: [
      {
        title: "Students and classes",
        text: "Teachers can maintain student profiles, record attendance and assessments, and organize timetables and homework. Summaries show how attendance and marks change over time.",
      },
      {
        title: "Certificates and approvals",
        text: "Student records supply the details for transfer certificates, bonafide certificates and marksheets. Principals can review requests and track approvals.",
      },
      {
        title: "Family communication and fees",
        text: "Parents can check attendance, results, messages and fee balances. School staff can track outstanding payments, generate receipts and share announcements.",
      },
    ],
    contribution: "I developed the role-based application with Next.js and SQL so staff could use the same student records for attendance tracking and certificate requests.",
    techs: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NextAuth.js", "SQL", "Recharts"],
    github: "https://github.com/Anshsrivastavaaa/School-Management-System",
  },
];
