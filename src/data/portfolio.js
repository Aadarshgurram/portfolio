/**
 * ============================================================
 *  ALL THE CONTENT OF THE SITE LIVES IN THIS FILE
 * ============================================================
 *  Edit the text, add or remove items, save, and the page
 *  updates. The numbers in the About section (projects,
 *  internships, certifications) are counted from the lists
 *  below, so you never have to change them by hand.
 * ============================================================
 */

export const personal = {
  name: "Aadarsh Gurram",
  initials: "AG",
  role: "Full Stack & AI/ML Developer",
  intro:
    "Final-year B.Tech CSE (AI & ML) student from Chittoor. I build web apps and machine learning projects with Python, React.js and FastAPI.",
  about: [
    "I'm a final-year B.Tech student in Computer Science Engineering (AI & ML). I work mostly in Python, React.js and FastAPI, and I have hands-on project work in machine learning and natural language processing.",
    "So far I've done three internships and built several projects end to end, including a voice-based IVR system, an AI email dashboard and a personal assistant chatbot. I'm looking for Full Stack Developer or AI/ML roles.",
  ],
  lookingFor: "Full Stack Developer / AI-ML roles",

  email: "g.aadarsh737@gmail.com",
  phone: "+91 94909 57383",
  whatsapp: "919490957383", // country code + number, no "+" and no spaces
  location: "Chittoor, Andhra Pradesh, India",

  // These files go inside the /public folder
  photo: "/professional_pic_1.jpeg",
  photoFallback: "/profile.jpg", // only used if the photo above is missing
  resume: "/Gurram_Aadarsh.pdf",

  socials: {
    github: "https://github.com/aadarshgurram",
    linkedin: "https://www.linkedin.com/in/aadarsh-gurram-ab50152a7",
    instagram: "https://www.instagram.com/aadarsh_gurram_",
  },
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const education = {
  degree: "B.Tech in Computer Science Engineering (AI & ML)",
  school: "Sri Venkateswara College of Engineering and Technology, Chittoor",
  period: "2023 – 2027",
  score: "87.5%",
};

/* ----------------------------- EXPERIENCE ----------------------------- */
export const experience = [
  {
    id: "infosys",
    role: "AI Intern",
    company: "Infosys Springboard",
    period: "Feb 2026 – Apr 2026",
    points: [
      "Developed and deployed an IVR system with FastAPI and Twilio, handling 6 intents across 15+ API endpoints.",
      "Implemented intent recognition using TwiML and tested it with real users.",
      "Delivered the complete system within 2 months.",
    ],
  },
  {
    id: "snestron",
    role: "Web Development Intern",
    company: "Snestron Systems Private Limited",
    period: "Jul 2025 – Oct 2025",
    points: [
      "Built and deployed a responsive personal portfolio website using HTML, CSS and JavaScript with animations.",
      "Showcased projects, skills and achievements with a clean, mobile-friendly interface during a 12-week internship.",
    ],
  },
  {
    id: "codtech",
    role: "Python Intern",
    company: "Codtech IT Solutions",
    period: "Feb 2025 – Apr 2025",
    points: [
      "Built a weather application with Python and the OpenWeatherMap API for real-time data.",
      "Wrote a file analysis script that processes text and PDF files, extracting word counts and summaries.",
      "Developed an emotion detection chatbot with NLTK and spaCy and trained a spam detection model with Scikit-learn.",
    ],
  },
];

/* -------------------------------- SKILLS -------------------------------- */
export const skills = [
  { id: "languages", title: "Programming Languages", items: ["Python", "Java", "JavaScript"] },
  {
    id: "ai",
    title: "AI, ML & NLP",
    items: ["Machine Learning", "Natural Language Processing", "Scikit-learn", "NLTK", "spaCy"],
  },
  {
    id: "frontend",
    title: "Frontend",
    items: ["React.js", "HTML", "CSS", "Bootstrap", "JavaScript"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    items: ["FastAPI", "REST APIs", "API Development", "Twilio", "SQLite", "Groq API"],
  },
  { id: "cloud", title: "Cloud & Deployment", items: ["Render", "Vercel"] },
  { id: "tools", title: "Tools", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook"] },
];

/* ------------------------------- PROJECTS -------------------------------
 * Clicking a project card opens `liveUrl` (your deployed project).
 * If `liveUrl` is empty it opens `githubUrl`, and if that is empty too
 * it opens your GitHub profile. Fill in the links below.
 * ------------------------------------------------------------------------ */
export const projects = [
  {
    id: "ivr",
    title: "IVR System",
    category: "Voice · Telephony",
    description:
      "Backend for a voice-based IVR system built around an IRCTC-style train inquiry. TwiML call flows understand the caller and reply automatically, handling 6 intents across 15+ API endpoints.",
    tech: ["Python", "FastAPI", "Twilio", "TwiML"],
    liveUrl: "https://ivr-app.onrender.com/", // TODO: add deployed link
    githubUrl: "https://github.com/Aadarshgurram/infosys-intern.git", // TODO: add repo link
  },
  {
    id: "dashboard",
    title: "Personal Dashboard Assistant",
    category: "Email · Productivity",
    description:
      "A dashboard that classifies, tracks and prioritizes emails, drafts replies with AI and syncs with Gmail and Google Calendar. Built for 30+ emails a day, it cut manual triage time by an estimated 40%.",
    tech: ["React.js", "JavaScript", "Gmail API", "Calendar API"],
    liveUrl: "https://my-dashboard-assistance.vercel.app",
    githubUrl: "https://github.com/Aadarshgurram/MyDashboardAssistance.git",
  },
  {
    id: "lizzie",
    title: "Lizzie AI",
    category: "Chatbot · Full Stack",
    description:
      "A personal assistant chatbot. NLTK and spaCy handle everyday requests and open-ended questions go to an LLM through the Groq API. Includes weather, reminders, notes, files, web search, a “Hey Lizzie” voice mode and secure login.",
    tech: ["React.js", "Python", "NLTK", "spaCy", "SQLite", "Groq API"],
    liveUrl: "https://lizzie-ai-eight.vercel.app/", // TODO: add deployed link
    githubUrl: "https://github.com/Aadarshgurram/lizzie-ai.git",
  },
  {
    id: "house-price",
    title: "House Price Prediction",
    category: "Machine Learning",
    description:
      "A Linear Regression model that predicts housing prices from structured datasets. Covers data preprocessing, feature engineering and model evaluation with Scikit-learn.",
    tech: ["Python", "Scikit-learn", "Linear Regression"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "weather",
    title: "Weather Application",
    category: "Web · API",
    description:
      "A weather app that pulls real-time data from the OpenWeatherMap API. Built during my Python internship at Codtech IT Solutions.",
    tech: ["Python", "OpenWeatherMap API"],
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "emotion-bot",
    title: "Emotion Detection Chatbot",
    category: "NLP · Chatbot",
    description:
      "A chatbot with emotion detection, built with NLTK and spaCy during my Python internship at Codtech IT Solutions.",
    tech: ["Python", "NLTK", "spaCy"],
    liveUrl: "",
    githubUrl: "",
  },
];

/* ---------------------------- CERTIFICATIONS ----------------------------
 * Each card previews the PDF (lightly blurred, with the name on top).
 * Clicking it opens a popup with "View Certificate".
 *
 *   file       PDF name inside public/certificates (copied from C:\certificates
 *              by scripts/sync-certificates.mjs)
 *   verifyUrl  optional "Verify online" link (Credly, edX ...)
 *   url        optional, overrides the PDF with any other link
 *
 * Every card needs a PDF in C:\certificates (listed in scripts/sync-certificates.mjs).
 * The first 9 are shown first; the rest appear under "Show all".
 * ------------------------------------------------------------------------ */
export const certifications = [
  {
    id: "servicenow-cad",
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow",
    category: "Certification",
    date: "Aug 2026",
    file: "servicenow-cad.pdf",
  },
  {
    id: "servicenow-csa",
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    category: "Certification",
    date: "Jul 2026",
    file: "servicenow-csa.pdf",
  },
  {
    id: "infosys-internship",
    title: "AI-Enabled Conversational IVR Modernization Framework (Internship 6.0)",
    issuer: "Infosys Springboard",
    category: "Internship",
    date: "Jun 2026",
    file: "infosys-internship-6.pdf",
  },
  {
    id: "blackbucks-internship",
    title: "AI & ML Engineer Short-Term Internship",
    issuer: "Blackbucks Education",
    category: "Internship",
    date: "Aug 2026",
    file: "blackbucks-ai-ml-internship.pdf",
  },
  {
    id: "ibm-ai-fundamentals",
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    category: "Artificial Intelligence",
    date: "Jun 2026",
    file: "ibm-ai-fundamentals.pdf",
    verifyUrl: "https://www.credly.com/go/MGxts6Ix",
  },
  {
    id: "ibm-getting-started-ai",
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    category: "Artificial Intelligence",
    date: "Feb 2025",
    file: "ibm-getting-started-ai.pdf",
    verifyUrl: "https://www.credly.com/badges/6ca0a26e-00ae-46dd-a124-b4ac2d84b4ae",
  },
  {
    id: "ibm-prompt-engineering",
    title: "Introduction to Prompt Engineering",
    issuer: "IBM (edX)",
    category: "Generative AI",
    date: "May 2024",
    file: "ibm-prompt-engineering.pdf",
    verifyUrl: "https://courses.edx.org/certificates/e52d3b92cd0c47ff88bb54447ce13cb9",
  },
  {
    id: "forage-deloitte",
    title: "Technology Job Simulation",
    issuer: "Deloitte · Forage",
    category: "Job Simulation",
    date: "Jul 2025",
    file: "deloitte-job-simulation.pdf",
  },
  {
    id: "forage-accenture",
    title: "Introduction to Accenture Job Simulation",
    issuer: "Accenture · Forage",
    category: "Job Simulation",
    date: "Jul 2025",
    file: "accenture-job-simulation.pdf",
  },
  {
    id: "codtech-hackathon",
    title: "Web Development Hackathon Participation",
    issuer: "Codtech IT Solutions",
    category: "Hackathon",
    date: "Jan 2025",
    file: "codtech-hackathon.pdf",
  },
  {
    id: "freedom-with-ai",
    title: "Freedom with AI Masterclass",
    issuer: "Freedom with AI",
    category: "Artificial Intelligence",
    date: "Jan 2025",
    file: "freedom-with-ai-masterclass.pdf",
  },
  {
    id: "davidsonx-excel",
    title: "Excel for Beginners",
    issuer: "DavidsonX (edX)",
    category: "Course",
    date: "May 2024",
    file: "davidsonx-excel-for-beginners.pdf",
    verifyUrl: "https://courses.edx.org/certificates/1342756e45f843adb857356be86fe6d2",
  },
  {
    id: "infosys-ai-primer",
    title: "Artificial Intelligence Primer Certification",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    date: "Dec 2025",
    file: "infosys-ai-primer.pdf",
  },
  {
    id: "infosys-intro-ai",
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    date: "Dec 2025",
    file: "infosys-intro-ai.pdf",
  },
  {
    id: "infosys-nlp",
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    date: "Dec 2025",
    file: "infosys-nlp.pdf",
  },
  {
    id: "infosys-deep-learning",
    title: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    date: "Dec 2025",
    file: "infosys-deep-learning.pdf",
  },
  {
    id: "infosys-computer-vision",
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    category: "Artificial Intelligence",
    date: "Dec 2025",
    file: "infosys-computer-vision.pdf",
  },
  {
    id: "infosys-data-science",
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    category: "Data Science",
    date: "Dec 2025",
    file: "infosys-data-science.pdf",
  },
  {
    id: "infosys-rpa",
    title: "Introduction to Robotic Process Automation",
    issuer: "Infosys Springboard",
    category: "Automation",
    date: "Dec 2025",
    file: "infosys-rpa.pdf",
  },
  {
    id: "infosys-python",
    title: "Basics of Python",
    issuer: "Infosys Springboard",
    category: "Programming",
    date: "Sep 2024",
    file: "infosys-python.pdf",
  },
];
