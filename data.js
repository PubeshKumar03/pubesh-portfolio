// ============================================================
// PORTFOLIO CONTENT CONFIG
// Edit this file to update your info. Nothing here is invented —
// fields not present in your resume are marked as placeholders
// (wrapped like "Add …") so they're easy to find and replace.
// ============================================================

const DATA = {
  name: "Pubesh Kumar K",
  title: "Aspiring DevOps & Cloud Engineer",
  location: "Tenkasi, Tamil Nadu, India",
  email: "pubeshpro03@gmail.com",
  phone: "+91 90420 19789",
  linkedin: "https://www.linkedin.com/in/pubesh-kumar-k-3b5013290/", // Add LinkedIn URL
  github: "https://github.com/PubeshKumar03", // Add GitHub URL
  resumeFile: "Pubesh_Kumar_K_Resume_ATS.pdf", // Add resume PDF filename/path
  photo: "WhatsApp Image 2026-07-26 at 11.12.17 PM.jpeg", // Add profile photo path

  tagline:
    "Computer Science graduate building toward DevOps and cloud engineering — comfortable across the stack, from React front ends to AWS infrastructure.",

  summary: [
    "Computer Science graduate (2026) with hands-on experience across full-stack development, cloud computing, and AI-powered application design.",
    "Comfortable with AWS, Docker, Git, and CI/CD fundamentals, backed by strong analytical thinking and collaborative teamwork.",
    "Currently deepening Linux, containers, and infrastructure-as-code skills through a structured, self-directed learning path.",
    "Looking to grow into a DevOps, Cloud Engineering, or Software Development role where I can apply and expand these skills.",
  ],

  strengths: [
    "Full-stack development (React, Node.js, REST APIs)",
    "Cloud fundamentals on AWS (EC2, S3, IAM, Lambda)",
    "Git-based workflows and CI/CD pipeline basics",
    "Linux command-line and shell scripting",
    "Prompt engineering & LLM-integrated applications",
  ],

  interestedIn: "DevOps, Cloud Engineering, and Software Development roles",

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "Java", "C", "C++", "SQL"],
    },
    {
      category: "Frontend",
      items: ["React.js", "HTML5", "CSS3", "Bootstrap", "Responsive Web Design"],
    },
    {
      category: "Backend",
      items: ["Node.js", "REST APIs", "MongoDB", "MySQL"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS (EC2, S3, IAM, Lambda)", "Git", "GitHub", "CI/CD Pipelines", "Docker", "Linux"],
    },
    {
      category: "AI & Prompt Engineering",
      items: ["Prompt Design", "LLM Integration", "Google APIs", "AI-Powered Application Development"],
    },
  ],

  experience: [
    {
      title: "Full Stack Developer Intern",
      company: "Izone Innovations",
      location: "", // Add location
      type: "Internship",
      start: "June 2025",
      end: "July 2025",
      points: [
        "Built and deployed a full-stack web application using React.js, Node.js, and Express.js; integrated RESTful APIs.",
        "Developed a mobile-first UI with HTML5, CSS3, and Bootstrap; managed the codebase using Git and GitHub with code reviews.",
      ],
      tech: ["React.js", "Node.js", "Express.js", "HTML5", "CSS3", "Bootstrap", "Git", "GitHub"],
    },
  ],

  projects: [
    {
      name: "AI Trip Planner",
      category: "AI/ML",
      description: "An intelligent itinerary planning application with AI-driven route optimization and personalized recommendations.",
      problem: "Manual trip planning is time-consuming and rarely accounts for personal preferences.",
      contribution: "Designed and built the application, integrating Google APIs and applying prompt engineering techniques for route optimization and personalization.",
      tech: ["Google APIs", "MongoDB", "Prompt Engineering"],
      features: ["AI-driven route optimization", "Personalized recommendations", "Itinerary planning"],
      github: "", // Add GitHub link
      demo: "", // Add live demo link
    },
    {
      name: "E-Waste Management Portal",
      category: "Web",
      description: "A web platform promoting responsible e-waste disposal and recycling awareness.",
      problem: "Improper e-waste disposal contributes to environmental harm and lost recoverable resources.",
      contribution: "Developed the web platform as part of an internship project, taking a data-driven approach to promote sustainability.",
      tech: [], // Add specific technologies used
      features: ["Responsible e-waste disposal guidance", "Recycling awareness", "Data-driven sustainability approach"],
      github: "", // Add GitHub link
      demo: "", // Add live demo link
    },
  ],

  certifications: [
    {
      name: "Cybersecurity Fundamentals",
      issuer: "Tamil Nadu Skill Development Corporation — Naan Mudhalvan Scheme (conducted by InGage)", // Add issuing organization
      date: "10 Oct 2025", // Add issue date
      credentialId: "NME2425EAU29352352829", // Add credential ID
      skills: [],
      verifyUrl: "", // Add verification URL
    },
    {
      name: "Salesforce Developer",
      issuer: "Tamil Nadu Skill Development Corporation — Naan Mudhalvan Scheme (in partnership with SmartBridge)", // Add issuing organization
      date: "10 Dec 2025", // Add issue date
      credentialId: "NMO2526EAU36042352829", // Add credential ID
      skills: [],
      verifyUrl: "", // Add verification URL
    },
    {
      name: "Robotic Process Automation",
      issuer: "Tamil Nadu Skill Development Corporation — Naan Mudhalvan Scheme (conducted by UiPath CSR)", // Add issuing organization
      date: "04 Oct 2025", // Add issue date
      credentialId: "NMO2425EAU27322352829", // Add credential ID
      skills: [],
      verifyUrl: "", // Add verification URL
    },
    {
      name: "Experience Based Project Learning",
      issuer: "Tamil Nadu Skill Development Corporation — Naan Mudhalvan Scheme (onducted by IBM)", // Add issuing organization
      date: "08 Oct 2025", // Add issue date
      credentialId: "NMO2526EAU36042352829", // Add credential ID
      skills: [],
      verifyUrl: "", // Add verification URL
    },
     {
      name: "Microsoft Office Essentials",
      issuer: "Tamil Nadu Skill Development Corporation — Naan Mudhalvan Scheme (conducted by Microsoft)", // Add issuing organization
      date: "30 May 2025", // Add issue date
      credentialId: "NMO2526EAU36042352829", // Add credential ID
      skills: [],
      verifyUrl: "", // Add verification URL
    },
  ],

  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Einstein College of Engineering",
      location: "", // Add location
      start: "2022",
      end: "2026",
      score: "CGPA: 7.0",
    },
    {
      degree: "HSC (Class XII)",
      institution: "St. Joseph Matriculation Higher Secondary School",
      location: "", // Add location
      start: "",
      end: "",
      score: "75.5%",
    },
    {
      degree: "SSLC (Class X)",
      institution: "St. Joseph Matriculation Higher Secondary School",
      location: "", // Add location
      start: "",
      end: "",
      score: "66.8%",
    },
  ],

  achievements: [], // Add achievements when available — section hides itself if empty
};
