// Single source of truth for all portfolio content.
// Edit text here; the pages and components read from this file.

export const site = {
  name: "Ziad Hamdy",
  role: "React Native Developer",
  // Browser-tab title for the home page, in the "Name | Role" style.
  tagline: "React Native & Mobile App Developer",
  description:
    "React Native developer building high-performance cross-platform mobile apps for iOS and Android.",
  location: "Maadi, Cairo, Egypt",
  copyrightYear: 2026,
  email: "ziadhamdymuhamed@gmail.com",
  phone: "+20 103 049 3174",
  phoneHref: "tel:+201030493174",
  resumePdf: "/files/Ziad_Hamdy_Mohamed_Resume.pdf",
  whatsapp: "https://wa.me/201030493174",
  socials: {
    linkedin: "https://www.linkedin.com/in/ziad-hamdy-827685197/",
    github: "https://github.com/ziadhamdy12",
  },
  currentCompany: {
    name: "IFG Holding",
    role: "React Native Developer (Mid-Level)",
    project: "Waseet",
  },
  formEndpoint: "https://formspree.io/f/mwvwoopw",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/playground", label: "Playground" },
  { href: "/contact", label: "Contact" },
];

export const marqueeWords = [
  "Ziad Hamdy",
  "React Native Developer",
  "iOS & Android",
  "Cross Platform",
  "Clean Architecture",
];

export const helpParagraphs = [
  "I build modern cross-platform mobile apps that are fast, scalable, and easy to maintain.",
  "From turning designs into pixel-perfect screens to integrating APIs, authentication, payments, maps, and push notifications, I take features from idea to the App Store and Google Play.",
  "I also care about performance, stability, and clean architecture, so apps stay smooth for users and easy for teams to grow.",
];

export const typedRoles = [
  "React Native Developer",
  "Mobile App Developer",
  "Cross Platform Developer",
];

export const heroStats = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 10, suffix: "+", label: "Applications developed" },
  { value: 10, suffix: "+", label: "Production mobile apps" },
];

export const skills = [
  { name: "React Native", level: 95, note: "Cross-platform mobile development" },
  { name: "JavaScript / TypeScript", level: 90, note: "Modern frontend development" },
  { name: "Redux / Redux Toolkit", level: 90, note: "State management architecture" },
  { name: "Firebase & APIs", level: 85, note: "Backend integration" },
];

// Grouped skills for the "Skills & Expertise" section.
export const skillGroups = [
  { title: "Mobile Core", items: ["React Native", "iOS & Android", "App Store & Google Play publishing"] },
  { title: "Languages", items: ["JavaScript", "TypeScript", "PHP", "SQL"] },
  {
    title: "State Management & API",
    items: ["Redux", "Redux Toolkit", "Redux Thunk", "REST APIs", "Google APIs"],
  },
  { title: "Backend & Database", items: ["PHP", "MySQL", "Firebase Auth", "Firestore", "FCM"] },
  {
    title: "Auth & Security",
    items: ["Google Sign-In (OAuth)", "Secure authentication", "Role-based access control"],
  },
  { title: "DevOps & Deployment", items: ["Git & GitHub", "Docker", "Jenkins CI/CD", "Linux", "AWS"] },
  { title: "Quality", items: ["Unit testing", "Integration testing", "Performance optimization", "Agile"] },
];

// Icons come from cdn.simpleicons.org; `slug` is the Simple Icons name.
export const techIcons = [
  { name: "React Native", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "JavaScript", slug: "javascript" },
  { name: "Redux", slug: "redux" },
  { name: "Firebase", slug: "firebase" },
  { name: "Google", slug: "google" },
  { name: "PHP", slug: "php" },
  { name: "MySQL", slug: "mysql" },
  { name: "Docker", slug: "docker" },
  { name: "Jenkins", slug: "jenkins" },
  { name: "Linux", slug: "linux" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "Android", slug: "android" },
  { name: "iOS", slug: "apple" },
  { name: "Google Play", slug: "googleplay" },
  { name: "App Store", slug: "appstore" },
  { name: "Postman", slug: "postman" },
];

export const techStack = [
  "React Native",
  "TypeScript",
  "JavaScript",
  "Redux Toolkit",
  "Firebase",
  "Google Sign-In",
  "REST APIs",
  "PHP",
  "MySQL",
  "Docker",
  "Jenkins CI/CD",
  "Git / GitHub",
];

export const services = [
  {
    title: "Mobile App Solutions",
    text: "Cross-platform apps for iOS & Android using modern React Native architecture.",
    icon: "mobile",
  },
  {
    title: "API Integration",
    text: "Integrating REST APIs, authentication, payments, and third-party services.",
    icon: "api",
  },
  {
    title: "Firebase Integration",
    text: "Authentication, push notifications, real-time database, and analytics.",
    icon: "firebase",
  },
  {
    title: "Performance Optimization",
    text: "Improve speed, reduce crashes, and optimize the user experience.",
    icon: "speed",
  },
  {
    title: "App Maintenance",
    text: "Bug fixing, updates, and improving the scalability of existing apps.",
    icon: "wrench",
  },
] as const;

export const aboutParagraphs = [
  "I specialize in developing high-quality mobile applications using React Native. My focus is building scalable architecture, clean UI, and fast-performing apps.",
  "I work closely with designers and backend teams to deliver reliable mobile solutions that align with business goals while maintaining an excellent user experience.",
];

export const experience = [
  {
    role: "React Native Developer (Mid-Level)",
    company: "IFG Holding",
    location: "Cairo, Egypt",
    period: "June 2026 – Present",
    points: [
      "Working on the Waseet mobile application as a mid-level React Native developer, contributing to feature development and ongoing platform improvements.",
    ],
    projects: "Waseet App (Waseet Alkul)",
  },
  {
    role: "React Native Developer",
    company: "O-Projects",
    location: "Cairo, Egypt",
    period: "December 2025 – May 2026",
    points: [
      "Developed and maintained production-grade React Native applications used by 10K+ users, delivering stable iOS/Android experiences with 99%+ crash-free sessions.",
      "Designed and implemented high-performance architecture with scalable state management for fast, reliable, maintainable apps.",
      "Led cross-functional collaboration to deliver 20+ business-aligned features, reducing delivery time by 30%.",
      "Integrated 15+ third-party APIs and services (payments, maps, notifications, analytics), increasing engagement by 25%.",
      "Implemented secure authentication flows and optimized state management, reducing API calls by 40% and improving app load time by 35%.",
      "Applied performance solutions including memoization, efficient rendering, optimized navigation, and network optimization to ensure smooth UX across devices.",
      "Wrote unit and integration tests, improving release reliability and reducing production bugs by 30%.",
    ],
    projects: "Frontiers Events, Beann & Bun, Cashato Delivery, Cashato Collector",
  },
  {
    role: "React Native Developer",
    company: "Camp Coding",
    location: "Tanta, Egypt",
    period: "August 2022 – November 2025",
    points: [
      "Developed and maintained full-stack mobile applications using React Native (frontend) and PHP (backend), serving thousands of active users.",
      "Led cross-functional teams through the complete SDLC, from requirement gathering to deployment.",
      "Integrated third-party APIs including payment processing, real-time updates, and data synchronization.",
      "Optimized MySQL database schemas and queries, improving response times by up to 40%.",
      "Designed and implemented secure authentication systems and role-based access control.",
    ],
    projects:
      "LABBEK, LASERJET Shop, Quest Med, Fouady, Camp Courses, Kidzenia, Game X, Mr. Dite",
  },
];

export const education = {
  degree: "Bachelor's Degree in Computer Science",
  period: "2019 – 2023",
  school: "Faculty of Computers and Information, Tanta University",
  detail: "GPA: B+ with Honors",
  coursework:
    "Algorithms, Data Structures, Database Systems, Software Engineering, Object-Oriented Programming",
};

export const resumeSummary =
  "Mobile Application Developer with 3+ years of experience building and deploying full-stack mobile applications. Specialized in React Native for cross-platform development, with strong expertise in Redux and Redux Thunk for efficient state management and asynchronous operations. Experienced in PHP backend development, database design, and performance optimization, enabling delivery of reliable, high-performance mobile solutions. Proven track record in app publishing and release management on Apple App Store and Google Play Store, with a strong understanding of React Native architecture, performance optimization, and best practices for scalable, maintainable applications.";

export const keyProjects = [
  {
    name: "Waseet App",
    org: "Waseet Alkul",
    text: "Contributing as a mid-level React Native developer to feature development and platform enhancements.",
  },
  {
    name: "Cashato Collector & Cashato Delivery",
    org: "O-Projects",
    text: "Dedicated mobile apps for field collectors and agents. Manages daily assigned orders, mandatory tasks, and live map navigation for collectors, alongside a full customer-facing delivery experience. Built complex state management flows with Redux Thunk; integrated live map navigation APIs; implemented settlement and performance analytics pages; ensured 99%+ crash-free sessions across iOS and Android.",
    tech: "React Native, Redux Toolkit, REST APIs, Map APIs, iOS, Android",
  },
  {
    name: "Frontiers Events",
    org: "O-Projects",
    text: "On-site event registration app that generates a personal QR code for each attendee; ushers scan the code to instantly produce an e-pass, eliminating manual check-in queues. Implemented QR code generation and scanning pipelines; built offline-capable data sync; optimized rendering for high-throughput event entry scenarios.",
    tech: "React Native, QR Code APIs, Redux, REST APIs",
  },
  {
    name: "Beann & Bun",
    org: "O-Projects",
    text: "All-in-one dining and loyalty app enabling customers to browse the menu, place orders, and earn exclusive rewards. Developed menu browsing, cart, and checkout flows; built loyalty points engine; integrated payment processing and push notification APIs.",
    tech: "React Native, Redux, Payment APIs, Notification Services",
  },
  {
    name: "LABBEK",
    org: "Camp Coding",
    text: "Global product marketplace connecting Egyptian users with international items for fast, direct doorstep delivery with an expanding international catalog. Built full-stack app with React Native frontend and PHP/MySQL backend; implemented product browsing, request flows, and order tracking; optimized database queries to reduce load times by 40%.",
    tech: "React Native, PHP, MySQL, REST APIs",
  },
  {
    name: "Smart Shelves Tracking System",
    org: "Graduation Project – IoT",
    text: "End-to-end IoT system for real-time shelf monitoring in retail environments, combining embedded hardware with a companion mobile application. Developed IoT firmware using Arduino and ESP8266 with HX711 weight sensors, PIR motion sensors, and servo motors; built the mobile app to receive and display shelf data transmitted via AT Commands.",
    tech: "React Native, Arduino, ESP8266, HX711, PIR Sensors, Servo Motors, AT Commands",
  },
];

export const technicalSkills = [
  { label: "Mobile Development", items: "React Native, Redux, Redux Thunk, Redux Toolkit, React Navigation, Expo" },
  {
    label: "Back-End Development",
    items: "PHP, MySQL, RESTful API Design, Database Schema Optimization, Role-Based Access Control",
  },
  { label: "Authentication & Security", items: "JWT, Secure Auth Flows, Session Management, Data Encryption" },
  {
    label: "Performance Optimization",
    items: "Memoization, Lazy Loading, Efficient Re-rendering, Network Optimization, FlatList Tuning",
  },
  { label: "Testing", items: "Unit Testing, Integration Testing, Crash Monitoring, Release Management" },
  { label: "Version Control", items: "Git, GitHub, Branching Strategies, Code Reviews" },
  {
    label: "App Publishing",
    items: "Apple App Store (TestFlight, App Review), Google Play Store (Internal/Production Tracks)",
  },
  { label: "Tools", items: "Visual Studio Code, PowerShell, Postman, MS Office" },
  { label: "Concepts", items: "OOP, Algorithms, Problem Solving, Agile Methodologies, Time Management" },
];

export const certifications = [
  {
    name: "React Native & Redux",
    text: "Completed advanced training in cross-platform mobile development, state management, and performance optimization.",
  },
];

export const languages = [
  { name: "Arabic", level: "Native Speaker" },
  { name: "English", level: "Professional Working Proficiency (Written and Spoken)" },
];

export const competencies = [
  "React Native",
  "Redux / Redux Toolkit",
  "Cross-Platform Mobile Development",
  "iOS & Android Publishing",
  "REST API Integration",
  "PHP Backend Development",
  "MySQL Database Optimization",
  "Secure Authentication",
  "Performance Optimization",
  "Unit & Integration Testing",
  "Git & GitHub",
  "Agile Methodologies",
];

export type ProjectCategory = "Food" | "Finance" | "E-learning";

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Food",
  "Finance",
  "E-learning",
];

export const projects: {
  title: string;
  category: ProjectCategory;
  image?: string;
  url?: string;
}[] = [
  { title: "280F", category: "Food", image: "/img/portfolio/portfolio-1.png" },
  { title: "Gates", category: "Finance", image: "/img/portfolio/gates.png" },
  { title: "Khamato", category: "Finance", image: "/img/portfolio/khamato.png" },
  { title: "Cashato Collector", category: "Finance", image: "/img/portfolio/cashto.webp",
    url: "https://play.google.com/store/apps/details?id=com.cashato_collector&hl=ar",
  },
  { title: "Cashato Delivery", category: "Finance", image: "/img/portfolio/cashto.webp",
    url: "https://apps.apple.com/us/app/cashato-delivery/id6752901448?l=ar",
  },
  { title: "Lokal Egypt", category: "Finance", image: "/img/portfolio/lokal.webp",
    url: "https://apps.apple.com/us/app/lokal-egypt/id6759270199?l=ar",
  },
  { title: "Frontiers", category: "Finance", image: "/img/portfolio/Frontiers.png" },
  { title: "Frontiers Lead App", category: "Finance", image: "/img/portfolio/Frontiers.png" },
  { title: "Labbek", category: "Food", image: "/img/portfolio/labbek.webp",
    url: "https://play.google.com/store/apps/details?id=com.laabek&hl=ar",
  },
  { title: "ليزرجيت للتسوق - LASERJET Shop", category: "Finance", image: "/img/portfolio/laserjet.webp" },
  { title: "الصاوي", category: "E-learning", image: "/img/portfolio/elsawi.webp",
    url: "https://play.google.com/store/apps/details?id=com.campcoding.mrelsawi&hl=ar",
  },
  { title: "Nagaah", category: "E-learning", image: "/img/portfolio/nagaah.webp",
    url: "https://play.google.com/store/apps/details?id=com.campcoding.nagaah&hl=ar",
  },
  { title: "Camp for English", category: "E-learning", image: "/img/portfolio/camp.webp",
    url: "https://play.google.com/store/search?q=camp+for+english&c=apps",
  },
  { title: "Dr Saged Loai", category: "E-learning", image: "/img/portfolio/saged.webp",
    url: "https://play.google.com/store/apps/details?id=com.camcoding.drsagedloaiedu&hl=ar",
  },
  { title: "E-Bridge Academy", category: "E-learning", image: "/img/portfolio/ebridage.webp",
    url: "https://play.google.com/store/apps/details?id=com.campcoding.ebridge_app&hl=ar",
  },
  { title: "Marked Place", category: "Finance", image: "/img/portfolio/markedplace.webp" },
  { title: "Med-Arena", category: "E-learning", image: "/img/portfolio/medarena.webp",
    url: "https://play.google.com/store/search?q=medarena&c=apps",
  },
  { title: "Bean N Bun", category: "Food", image: "/img/portfolio/portfolio-2.png",
    url: "https://apps.apple.com/us/app/bean-n-bun/id6636480988?l=ar",
  },
];
