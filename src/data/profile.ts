export const PERSONAL = {
  name: "Pranto Mollik",
  title: "B.Tech CSE Graduate",
  location: "Dhaka, Bangladesh",
  email: "prantomollik2003@gmail.com",
  whatsapp: "+8801817642605",
  resumeLink: "/downloads/Pranto_Resume.pdf",
  github: "https://github.com/PinkOwOjak",
  linkedin: "https://linkedin.com/in/pranto-mollik",
};

export const ABOUT_SUMMARY =
  "Computer Science graduate from NIT Silchar, now in Dhaka. I build and test software, from a train tracking Android app to machine learning services, and research security and ML, with four papers accepted at conferences.";

export interface CareerEntry {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  links?: { label: string; href: string }[];
}

export const CAREER: CareerEntry[] = [
  {
    title: "NIT Silchar",
    subtitle: "Research Assistant, CSE",
    period: "2025–26",
    description:
      "Jul 2025 – Jul 2026, under Dr. Ripon Patgiri. Trained and evaluated ML models, audited a benchmark dataset for data leakage, first-authored a cryptanalysis survey and a new defence method, and built an interactive SHA-3 visualiser.",
  },
  {
    title: "Industrial Internship",
    subtitle: "Cybersecurity & Cryptography",
    period: "2025",
    description:
      "Jun – Jul 2025, under Dr. Ripon Patgiri. Studied SHA-3 internals and visualised its round transformations.",
    links: [
      {
        label: "Certificate",
        href: "/downloads/Industrial_Internship_Certificate.pdf",
      },
    ],
  },
  {
    title: "Brainwave Matrix Solutions",
    subtitle: "Web Development Intern",
    period: "2024",
    description:
      "Jun – Aug 2024. Built and tested a full-stack blog platform (JavaScript, Node.js, PostgreSQL) with REST APIs and user login.",
    links: [
      { label: "Certificate", href: "/downloads/Brainwave_Certificate.pdf" },
      {
        label: "Recommendation Letter",
        href: "/downloads/Brainwave_Letter_of_Recommendation.pdf",
      },
    ],
  },
  {
    title: "NIT Silchar",
    subtitle: "B.Tech, Computer Science & Engineering",
    period: "2026",
    description:
      "Nov 2022 – May 2026. CGPA 6.76/10, on the ICCR Suborno Jayanti Scholarship.",
  },
  {
    title: "Adamjee Cantonment College",
    subtitle: "Higher Secondary (Science)",
    period: "2021",
    description:
      "HSC GPA 5.00/5.00. SSC at Badda Alatunnesa School & College, 2019, also GPA 5.00/5.00.",
  },
];

export const RESEARCH_PAPERS = [
  {
    title:
      "A Systematization of Cryptanalysis Techniques for Reduced-Round Keccak",
    venue: "MAITRI 2026",
    firstAuthor: true,
  },
  {
    title:
      "How Much of Your IoT Intrusion Detector Is Leakage? A Leakage-Safe Audit of Edge-IIoTset",
    venue: "ICCCMLA 2026",
    firstAuthor: true,
  },
  {
    title:
      "PolyMTD: A Moving-Target Defence for Cryptographic Primitives",
    venue: "CICT 2026",
    firstAuthor: true,
  },
  {
    title:
      "Long-Horizon Dengue Forecasting Using Machine Learning and Climate Data",
    venue: "MAITRI 2026",
    firstAuthor: false,
  },
];

export const SKILL_GROUPS = {
  research: ["Python", "PyTorch", "pandas", "YOLOv8", "SHAP", "Cryptanalysis"],
  build: [
    "Python",
    "JavaScript",
    "React",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Flutter",
    "Docker",
  ],
};

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Find My Train: Bangladesh",
    category: "Android · Flutter · FastAPI",
    description:
      "Real-time Bangladesh Railway tracking app with 10K+ downloads. I built the live train map, which predicts train positions from schedules and rider GPS.",
    image: "/images/find-my-train.svg",
    link: "https://github.com/PinkOwOjak/find-my-br-train",
  },
  {
    title: "IoT Intrusion Detection Service",
    category: "MLOps · Python · FastAPI · Docker",
    description:
      "A security model served as an API, with leakage-safe features, a CI accuracy gate, automated tests and data-drift checks.",
    image: "/images/iot-ids-mlops.svg",
    link: "https://github.com/PinkOwOjak/iot-ids-mlops",
  },
  {
    title: "RailCast-DE",
    category: "Graph forecasting · LLM agent",
    description:
      "Co-authored system that forecasts German railway delays and suggests mitigation with an LLM agent. It beat every forecasting baseline and never worsened 100 simulated disruptions.",
    image: "/images/railcast.svg",
  },
  {
    title: "Self-Driving Steering Prediction",
    category: "Deep learning · YOLOv8 · Capstone",
    description:
      "Team of five. I led the YOLOv8 component of the best of six pipelines tested (R² 0.875 at 31.86 FPS).",
    image: "/images/steering.svg",
  },
  {
    title: "Plyo",
    category: "TypeScript · Web and mobile game",
    description:
      "Quick head-to-head games, starting with 3D Hand Cricket: play a bot, a friend on one device, or online.",
    image: "/images/plyo.svg",
    link: "https://github.com/PinkOwOjak/Plyo",
  },
  {
    title: "PolyMTD Keccak Variants",
    category: "Cryptography · Research · Keccak",
    description:
      "Step-by-step visualiser of the Keccak permutation and its PolyMTD structural variants.",
    image: "/images/polymtd.png",
    link: "https://pinkowojak.github.io/PolyMTD-Keccak-Variants/",
  },
  {
    title: "PRNG Visualizer",
    category: "Visualization · Randomness · JavaScript",
    description:
      "Interactive visualizer for comparing pseudo-random number generator behavior and output patterns.",
    image: "/images/prng-visualizer.png",
    link: "https://pinkowojak.github.io/PRNG-Visualizer/",
  },
  {
    title: "Skincare Tracker",
    category: "Health · Tracking · Productivity",
    description:
      "Track skincare routines, habits and personal care progress over time.",
    image: "/images/skincare-tracker.png",
    link: "https://pinkowojak.github.io/skincare-tracker/",
  },
];

export const SOCIAL_LINKS = {
  github: PERSONAL.github,
  linkedin: PERSONAL.linkedin,
  email: `mailto:${PERSONAL.email}`,
  whatsapp: `https://wa.me/${PERSONAL.whatsapp.replace(/\D/g, "")}`,
};
