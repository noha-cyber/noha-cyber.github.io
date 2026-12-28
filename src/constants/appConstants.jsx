export const ARABIC_QUOTE = "وَأَحْسِنُوٓا۟ ۛ إِنَّ ٱللَّهَ يُحِبُّ ٱلْمُحْسِنِينَ";
export const EMAIL = "noha10.ali@gmail.com";
export const NAV = ["Home", "Skills", "Experience", "Education", "Projects", "Blog", "About", "Contact"];


export const SKILL_DOMAINS = [
  {
    id: "mobile",
    label: "Mobile Dev",
    icon: "📱",
    accent: "#54A0D1",
    tagline: "Cross-platform apps that feel native",
    skills: ["Flutter", "Dart", "Firebase", "REST APIs", "State Management (BLoC, GetX, MobX)", "Responsive UI", "Figma UI/UX"],
  },
  {
    id: "web",
    label: "Web Dev",
    icon: "🌐",
    accent: "#7B9E87",
    tagline: "Interfaces people actually enjoy using",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "HTML/CSS", "Responsive Design", "Bootstrap", "WordPress", "REST APIs", "Spring Boot (Java)", "Python/Django", "MySQL", "Postman", "Git/GitHub", "CI/CD"],
  },
  {
    id: "security",
    label: "Blue Team & AI Security Research",
    icon: "🛡",
    accent: "#C8966B",
    tagline: "Read the logs. Find the threat.",
    skills: ["SIEM & Log Analysis (Splunk)", "Alert Triage", "Incident Response", "Network Traffic Analysis", "Python Automation", "Wireshark", "Steghide / Forensics", "Linux", "Secure Coding", "OWASP Top 10", "MITRE ATT&CK", "NIST / ISO 27001", "Deep Learning (Keras)"],
  },
];

export const PROJECTS = [
  {
    // Private repo: no link on purpose. The card shows projects.privateNote instead.
    title: "Encrypted Traffic Analysis: Tor & VPN Detection",
    desc: "Built a machine learning model (Random Forest + XGBoost) that spots Tor and VPN traffic from flow metadata alone, without reading the encrypted content. Useful where company policy blocks them.",
    tags: ["Python", "XGBoost", "SHAP", "Network Security"],
    domain: "security",
    alsoIn: ["research"], // also listed under the Research & Dev tab
    icon: "🔐",
    link: null,
    accent: "#C8966B",
  },
  {
    title: "Beam Management in 5G NR",
    desc: "MATLAB course project on machine-learning beam selection for 5G mmWave: three neural network and ensemble approaches compared against the MathWorks baseline.",
    tags: ["MATLAB", "Deep Learning", "5G NR"],
    domain: "research",
    icon: "📡",
    link: "https://github.com/N-r0bin/Beam-Management-5G-NR",
    accent: "#C8966B",
  },
  {
    // Notebook is private for now: no link on purpose. The card shows projects.courseNote instead.
    title: "Healthcare Network Attack Detection",
    desc: "Deep learning course project. A neural network (MLP) that detects attacks in healthcare network data, outperforming logistic regression and random forest on unseen test data.",
    tags: ["Python", "Keras", "Deep Learning", "MLP"],
    domain: "security",
    alsoIn: ["research"],
    icon: "🏥",
    link: null,
    noteKey: "courseNote",
    accent: "#C8966B",
  },
  {
    title: "Steghide Extractor",
    desc: "Shell script automating hidden data extraction using steghide — built to streamline digital forensic investigations.",
    tags: ["Bash", "Forensics", "Automation"],
    domain: "security",
    icon: "🔍",
    link: "https://github.com/N-r0bin/steghide-extractor",
    accent: "#C8966B",
  },
  {
    title: "Security Reports",
    desc: "Documented real-world attack scenarios: DDoS, phishing, and web-based exploits — structured as professional SOC incident reports.",
    tags: ["SIEM", "Incident Response", "Blue Team"],
    domain: "security",
    icon: "📖",
    link: "https://github.com/N-r0bin/Security-Reports",
    accent: "#C8966B",
  },
  {
    title: "Flight Search App",
    desc: "React-powered flight search interface with live filtering, dynamic results, and clean component architecture.",
    tags: ["React", "JavaScript", "API"],
    domain: "web",
    icon: "✈",
    link: "https://github.com/N-r0bin/React-Flight-Search-App",
    accent: "#7B9E87",
  },
  {
    title: "Spring Boot CRUD Auth",
    desc: "Secure backend with authentication, role-based authorization, and full CRUD operations — built with Spring Boot.",
    tags: ["Java", "Spring Boot", "Auth", "Backend"],
    domain: "web",
    icon: "🔧",
    link: "https://github.com/N-r0bin/spring_boot_crud_auth",
    accent: "#7B9E87",
  },
  {
    title: "Pangea: Multilingual Web Chat",
    desc: "Led a student team building a real-time chat app with Django, and implemented the client-server communication over WebSockets. Google Translate is built in, so people can read the chat in 11 languages.",
    tags: ["Python", "Django", "WebSockets", "Team Lead"],
    domain: "web",
    icon: "💬",
    link: "https://github.com/N-r0bin/Pangea",
    accent: "#7B9E87",
  },
  {
    title: "Blood Buddy",
    desc: "Mobile blood donation platform built with Flutter & MySQL, connecting donors to those in need in real time.",
    tags: ["Flutter", "Dart", "MySQL", "Mobile"],
    domain: "mobile",
    icon: "🩸",
    link: "https://github.com/N-r0bin/blood_buddy_nv",
    accent: "#54A0D1",
  },
  {
    title: "Restaurant App",
    desc: "Full-featured Flutter restaurant app with menu browsing, ordering flow, and responsive UI.",
    tags: ["Flutter", "Dart", "UI/UX"],
    domain: "mobile",
    icon: "🍽",
    link: "https://github.com/N-r0bin/Restaurant_App",
    accent: "#54A0D1",
  },
];

export const CERTS = [
  { name: "Google Cybersecurity Professional Certificate", org: "Google", icon: "🎓" },
  { name: "Blue Team Junior Analyst (BTJA)", org: "Security Blue Team", icon: "🛡" },
]; 