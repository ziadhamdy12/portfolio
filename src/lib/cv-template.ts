// Default LaTeX source for the /playground CV editor: Ziad's latest CV.
// String.raw keeps every backslash exactly as written.
export const CV_FILE_NAME = "Ziad_Hamdy_Mohamed_CV.tex";

export const CV_TEMPLATE = String.raw`\documentclass[10.5pt,a4paper]{article}

\usepackage[margin=0.55in,top=0.5in,bottom=0.5in]{geometry}
\usepackage{titlesec}
\usepackage{enumitem}
\usepackage{hyperref}
\usepackage{xcolor}
\usepackage[T1]{fontenc}
\usepackage{mathptmx}

\definecolor{navy}{HTML}{000000}
\definecolor{gray}{HTML}{000000}

\pagestyle{empty}
\setlength{\parindent}{0pt}

\hypersetup{colorlinks=true, urlcolor=navy}
\urlstyle{same}

\titleformat{\section}{\bfseries\large\color{navy}}{}{0em}{}[\vspace{2pt}\color{navy}\hrule\vspace{2pt}]
\titlespacing*{\section}{0pt}{6pt}{2pt}

\newlist{cvitems}{itemize}{1}
\setlist[cvitems]{leftmargin=14pt, itemsep=0pt, topsep=1pt, label=\textbullet}

\setlength{\parskip}{0pt}
\linespread{0.90}

\newcommand{\jobheader}[3]{%
  \textbf{#1} \quad {\color{gray}#2} \hfill {\color{gray}\textit{#3}}\par\vspace{2pt}
}

\newcommand{\projectheader}[1]{\textbf{#1}\par}

\begin{document}

% ---------- Header ----------
\begin{center}
  {\huge \bfseries \color{navy} Ziad Hamdy Mohamed}\\[2pt]
  {\large Mobile Application Developer \ | \ React Native}\\[2pt]
  {\small
    Cairo, Egypt \quad\textperiodcentered\quad
    +20 103 049 3174 (WhatsApp) \quad\textperiodcentered\quad
    \href{mailto:ziadhamdymuhamed@gmail.com}{ziadhamdymuhamed@gmail.com}\\[2pt]
    \href{https://www.linkedin.com/in/ziad-hamdy-827685197/}{LinkedIn} \quad\textperiodcentered\quad
    \href{https://github.com/ziadhamdy12}{GitHub} \quad\textperiodcentered\quad
    \href{https://ziadhamdy.vercel.app/}{Portfolio}
  }
\end{center}
\vspace{-10pt}

% ---------- Summary ----------
\section*{Professional Summary}
Mobile Application Developer with 3+ years of experience building and deploying full-stack mobile applications. Specialized in React Native for cross-platform development, with strong expertise in Redux and Redux Thunk for efficient state management and asynchronous operations. Experienced in PHP backend development, database design, and performance optimization, enabling delivery of reliable, high-performance mobile solutions. Proven track record in app publishing and release management on Apple App Store and Google Play Store, with a strong understanding of React Native architecture, performance optimization, and best practices for scalable, maintainable applications.

% ---------- Experience ----------
\section*{Work Experience}
\jobheader{React Native Developer (Mid-Level)}{IFG Holding, Cairo, Egypt}{June 2026 -- Present}
\begin{cvitems}
  \item Working on the Waseet mobile application as a mid-level React Native developer, contributing to feature development and ongoing platform improvements.
\end{cvitems}

\jobheader{React Native Developer}{O-Projects, Cairo, Egypt}{December 2025 -- May 2026}
\begin{cvitems}
  \item Developed and maintained production-grade React Native applications used by 10K+ users, delivering stable cross-platform experiences on iOS and Android with 99\%+ crash-free sessions.
  \item Designed and implemented high-performance React Native architecture applying performance optimization techniques and scalable state management for fast, reliable, and maintainable apps.
  \item Led cross-functional collaboration with product managers, designers, and backend engineers to deliver 20+ business-aligned features, reducing delivery time by 30\%.
  \item Integrated 15+ third-party APIs and services (payments, maps, notifications, analytics), increasing user engagement by 25\%.
  \item Implemented secure authentication flows and optimized state management, reducing API calls by 40\% and improving app load time by 35\%.
  \item Applied performance solutions including memoization, efficient rendering, optimized navigation, and network optimization to ensure smooth UX across devices.
  \item Wrote unit and integration tests, improving release reliability and reducing production bugs by 30\%.
  \item Key Projects: Frontiers Events, Beann \& Bun, Cashato Delivery, Cashato Collector.
\end{cvitems}

\jobheader{React Native Developer}{Camp Coding, Tanta, Egypt}{August 2022 -- November 2025}
\begin{cvitems}
  \item Developed and maintained full-stack mobile applications using React Native (frontend) and PHP (backend), serving thousands of active users.
  \item Led cross-functional development teams through the complete software development lifecycle -- from requirement gathering to deployment.
  \item Integrated third-party APIs including payment processing, real-time updates, and data synchronization.
  \item Optimized MySQL database schemas and queries, improving application response times by up to 40\%.
  \item Designed and implemented secure authentication systems and role-based access control for sensitive user data.
  \item Key Projects: LABBEK, LASERJET Shop, Quest Med, Fouady, Camp Courses, Kidzenia, Game X, Mr. Dite.
\end{cvitems}

% ---------- Projects ----------
\section*{Key Projects}
\projectheader{Waseet App (Waseet Alkul)}
\textit{Contributing as a mid-level React Native developer to feature development and platform enhancements.}\\[2pt]

\projectheader{Cashato Collector \& Cashato Delivery (O-Projects)}
\textit{Dedicated mobile apps for field collectors and agents. Manages daily assigned orders, mandatory tasks, and live map navigation for collectors, alongside a full customer-facing delivery experience. Built complex state management flows with Redux Thunk; integrated live map navigation APIs; implemented settlement and performance analytics pages; ensured 99\%+ crash-free sessions across iOS and Android. \textbf{Technologies:} React Native, Redux Toolkit, REST APIs, Map APIs, iOS, Android.}\\[2pt]

\projectheader{Frontiers Events (O-Projects)}
\textit{On-site event registration app that generates a personal QR code for each attendee; ushers scan the code to instantly produce an e-pass, eliminating manual check-in queues. Implemented QR code generation and scanning pipelines; built offline-capable data sync; optimized rendering for high-throughput event entry scenarios. \textbf{Technologies:} React Native, QR Code APIs, Redux, REST APIs.}\\[2pt]

\projectheader{Beann \& Bun (O-Projects)}
\textit{All-in-one dining and loyalty app enabling customers to browse the menu, place orders, and earn exclusive rewards. Developed menu browsing, cart, and checkout flows; built loyalty points engine; integrated payment processing and push notification APIs. \textbf{Technologies:} React Native, Redux, Payment APIs, Notification Services.}\\[2pt]

\projectheader{LABBEK (Camp Coding)}
\textit{Global product marketplace connecting Egyptian users with international items for fast, direct doorstep delivery with an expanding international catalog. Built full-stack app with React Native frontend and PHP/MySQL backend; implemented product browsing, request flows, and order tracking; optimized database queries to reduce load times by 40\%. \textbf{Technologies:} React Native, PHP, MySQL, REST APIs.}\\[2pt]

\projectheader{Smart Shelves Tracking System (Graduation Project -- IoT)}
\textit{End-to-end IoT system for real-time shelf monitoring in retail environments, combining embedded hardware with a companion mobile application. Developed IoT firmware using Arduino and ESP8266 with HX711 weight sensors, PIR motion sensors, and servo motors; built the mobile app to receive and display shelf data transmitted via AT Commands. \textbf{Technologies:} React Native, Arduino, ESP8266, HX711, PIR Sensors, Servo Motors, AT Commands.}

% ---------- Skills ----------
\section*{Technical Skills}
\begin{cvitems}[itemsep=0pt]
  \item[] \textbf{Mobile Development:} React Native, Redux, Redux Thunk, Redux Toolkit, React Navigation, Expo
  \item[] \textbf{Back-End Development:} PHP, MySQL, RESTful API Design, Database Schema Optimization, Role-Based Access Control
  \item[] \textbf{Authentication \& Security:} JWT, Secure Auth Flows, Session Management, Data Encryption
  \item[] \textbf{Performance Optimization:} Memoization, Lazy Loading, Efficient Re-rendering, Network Optimization, FlatList Tuning
  \item[] \textbf{Testing:} Unit Testing, Integration Testing, Crash Monitoring, Release Management
  \item[] \textbf{Version Control:} Git, GitHub, Branching Strategies, Code Reviews
  \item[] \textbf{App Publishing:} Apple App Store (TestFlight, App Review), Google Play Store (Internal/Production Tracks)
  \item[] \textbf{Tools:} Visual Studio Code, PowerShell, Postman, MS Office
  \item[] \textbf{Concepts:} OOP, Algorithms, Problem Solving, Agile Methodologies, Time Management
\end{cvitems}

% ---------- Education ----------
\section*{Education}
\jobheader{Faculty of Computers and Information, Tanta University}{Bachelor's Degree in Computer Science, GPA: B+ with Honors}{2019 -- 2023}

% ---------- Certificates ----------
\section*{Certifications}
\begin{cvitems}
  \item React Native \& Redux: Completed advanced training in cross-platform mobile development, state management, and performance optimization.
\end{cvitems}

% ---------- Languages ----------
\section*{Languages}
\begin{cvitems}
  \item Arabic: Native Speaker
  \item English: Professional Working Proficiency (Written and Spoken)
\end{cvitems}

\end{document}
`;
