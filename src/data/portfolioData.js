// ============================================================
// portfolioData.js — Centralized configuration for Hafiz Talha Amir's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Hafiz Talha Amir",
  firstName: "Hafiz Talha Amir",
  brandName: "Hafiz Talha Amir",
  title: "Artificial Intelligence Engineer",
  location: "Lahore, Punjab, Pakistan",
  phone: "+92 303 6806879",
  emails: {
    primary: "amirtalha00@gmail.com",
    secondary: "amirtalha00@gmail.com",
  },
  summary:
    "Results-driven Artificial Intelligence Engineer and current BSAI student (6th Semester) with a robust foundation in machine learning, full-stack application development, and workflow automation. Proven track record of designing data-private, edge-deployed AI solutions and secure web applications.",
  resumeUrl: "/Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com", // Placeholder, user can update
  linkedin: "https://linkedin.com/in/talha-amir-04a523266",
  instagram: "https://instagram.com", // Placeholder, user can update
};

export const heroContent = {
  greeting: "Hi, I'm Hafiz Talha Amir",
  titleHighlight: "AI Engineer",
  subtitle:
    "I build data-private, edge-deployed AI solutions, machine learning pipelines, and secure full-stack web applications.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:amirtalha00@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Hafiz Talha Amir,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Hafiz Talha Amir</span>, a results-driven Artificial Intelligence Engineer and current BSAI student (6th Semester) based in Lahore, Pakistan. I am dedicated to designing data-private, edge-deployed AI solutions and building secure full-stack web applications.`,
  techStack: ["Python", "Ollama & Gemma 2", "Flask & SQLite"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I design and deploy intelligent solutions",
  description:
    "I follow a structured and optimized engineering pipeline — from system architecture to secure local deployment.",
  cards: [
    {
      number: "01",
      title: "Research & Modeling",
      text: "Analyzing project goals, studying local LLM benchmarks, and evaluating hardware requirements for sustainable edge AI inference.",
    },
    {
      number: "02",
      title: "Pipeline Engineering",
      text: "Designing deterministic processing pipelines, combining string algorithms with zero-temp classifiers for low-latency responses.",
    },
    {
      number: "03",
      title: "Full-Stack Dev",
      text: "Developing scalable backend APIs in Flask/Python and setting up relational database schemas using SQLite.",
    },
    {
      number: "04",
      title: "Deploy & Automate",
      text: "Rigorous hardware testing, on-device edge deployment with Ollama, and setting up workflow automations using n8n.",
    },
  ],
  endText: "Ready to deploy!",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "AI & Machine Learning",
      skills: [
        { name: "Ollama Inference Engine", level: 90 },
        { name: "Google Gemma 2 (SLM)", level: 88 },
        { name: "Scikit-learn", level: 82 },
        { name: "Pandas & NumPy", level: 85 },
        { name: "Prompt Engineering", level: 90 }
      ]
    },
    {
      title: "Backend & Web Development",
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 80 },
        { name: "Flask", level: 85 },
        { name: "SQLite", level: 85 },
        { name: "Streamlit", level: 88 },
        { name: "HTML5 & CSS3", level: 85 }
      ]
    },
    {
      title: "Automation & Tools",
      skills: [
        { name: "n8n Workflow Automation", level: 85 },
        { name: "Git & GitHub", level: 80 },
        { name: "Microsoft Excel", level: 85 },
        { name: "VS Code", level: 90 }
      ]
    }
  ]
};

// Brand New Internships Data
export const internshipsList = [
  {
    organization: "Software Training Program — Lahore, Pakistan",
    role: "Python Developer Intern",
    duration: "2023 - Present",
    skills: [
      "Custom algorithmic scripting and console applications using core Python libraries.",
      "Object-oriented pattern implementation and structured error handling.",
      "Modular workflow automation development with strict runtime constraints."
    ],
    tech: ["Python", "OOP", "Workflow Automation", "Algorithms"]
  }
];

// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex artificial intelligence and logic flows into modular, bug-free scripts." },
  { name: "Analytical Thinking", icon: "📊", desc: "Analyzing LLM tokens/sec speed and crisis-detection latencies to find optimal configurations." },
  { name: "Edge Privacy focus", icon: "🔒", desc: "Ensuring 100% on-device data sovereignty to align with GDPR/HIPAA compliance frameworks." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working alongside cross-functional developers to integrate backends with frontend interfaces." },
  { name: "Adaptability", icon: "🌟", desc: "Quickly picking up emerging AI technologies, inference runtimes, and local model releases." },
  { name: "Time Management", icon: "⏰", desc: "Balancing academic workloads at UMT (6th Semester) with intensive backend coding and internships." }
];

export const projects = [
  {
    id: "mindbridge",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "MindBridge",
    description:
      "MindBridge — A privacy-first, fully localized mental health chatbot. Architected a three-tier edge AI chatbot achieving 100% on-device data sovereignty aligned with GDPR/HIPAA-compliant data privacy architecture. Engineered a deterministic, two-tier crisis detection pipeline combining string-scanning and zero-temperature LLM classifiers to intercept high-risk language in under 1 ms. Benchmarked system hardware performance metrics, achieving sustainable local inference of 8-14 tokens/sec on consumer-grade CPU hardware.",
    techTags: [
      "Python",
      "Ollama",
      "Gemma 2",
      "Streamlit",
      "SQLite",
      "Prompt Engineering",
      "Edge AI",
      "Data Sovereignty"
    ],
    links: {
      github: "https://github.com",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "academic-portal",
    number: "02",
    badge: null,
    title: "Student Academic Portal",
    description:
      "A secure, full-stack web application facilitating simulated user interactions for university student record management. Developed relational database schemas in SQLite to handle student authentication, course enrollments, grade configurations, and transactional data updates safely, connected to a responsive web frontend.",
    techTags: ["Python", "Flask", "SQLite", "HTML5", "CSS3", "REST API", "Database Design"],
    links: {
      github: "https://github.com",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Generative AI: Prompt Engineering Basics",
      issuer: "IBM (via Coursera)",
      icon: "🧠",
      pdfUrl: "/certificates/Coursera_Prompt_Engineering.pdf",
    },
    {
      name: "Developing AI Applications with Python and Flask",
      issuer: "IBM (via Coursera)",
      icon: "🐍",
      pdfUrl: "/certificates/Coursera_Developing_AI_Apps.pdf",
    },
    {
      name: "Python for Data Science, AI & Development",
      issuer: "IBM (via Coursera)",
      icon: "📊",
      pdfUrl: "/certificates/Coursera_Python_Data_Science.pdf",
    },
  ],
  viewAllUrl: "/Resume.pdf",
};

export const education = {
  degree: "BS in Artificial Intelligence (BSAI)",
  institution: "University of Management and Technology (UMT)",
  cgpa: "6th Semester",
  graduation: "2023 - Present",
  list: [
    {
      degree: "BS in Artificial Intelligence (BSAI)",
      institution: "University of Management and Technology (UMT)",
      duration: "2023 – Present",
      location: "Lahore, Pakistan",
      details: "Focusing on Machine Learning, Deep Learning, Natural Language Processing, Local Runtimes, and Edge AI."
    },
    {
      degree: "Intermediate (Pre-Medical)",
      institution: "Unique College, Lahore",
      duration: "2021 – 2022",
      location: "Lahore, Pakistan",
      details: "Fostered a strong foundation in analytical methods, mathematics, and logical analysis."
    },
    {
      degree: "Matriculation (Science)",
      institution: "Cathedral School, St. Andrew’s Church, Lahore",
      duration: "2019 – 2021",
      location: "Lahore, Pakistan",
      details: "Completed core scientific coursework in physics, chemistry, biology, and computer applications."
    }
  ]
};

export const footerContent = {
  taglines: [
    "Artificial Intelligence Engineer",
    "Python · Ollama · Flask · n8n",
    "Edge-Deployed Secure AI Solutions",
  ],
  credential: "BS AI Student @ UMT · Lahore",
  copyright: `© ${new Date().getFullYear()} Hafiz Talha Amir | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
