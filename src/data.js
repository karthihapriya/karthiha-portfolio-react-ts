export const profile = {
  name: "Karthihapriya S",
  email: "skarthiha99@gmail.com",
  linkedin: "https://www.linkedin.com/in/karthiha-priya-863766039/",
  cv: "/Karthihapriya_Frontend_Developer_Resume.pdf",
  photo: "/photo.jpg",
  roles: ["Application Developer", "Front-End Developer"],
  intro:
    "I build scalable, performance-driven web applications using React.js, TypeScript, and modern frontend technologies, transforming complex requirements into seamless user experiences.",
  location: "Based in Dubai, UAE · Open to roles in Sharjah and remote.",
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const aboutText =
  "I'm a Frontend Developer with 5 years of experience building scalable, responsive, and high-performance web applications using React.js, JavaScript, and TypeScript. I've worked on enterprise-level projects, including Shutterfly and GE Gas Power SMARTSHOP, developing reusable UI components, integrating REST APIs, implementing real-time features using WebSockets and Pusher, and optimizing application performance.";
export const aboutText2 =
  "I enjoy turning complex business requirements into intuitive user experiences. I'm passionate about writing clean, maintainable code, solving technical challenges, and building reliable applications that deliver real business value.";

export const stats = [
  { value: "5 Years", label: "building frontend applications" },
  { value: "2", label: "enterprise-level projects" },
  { value: "60%", label: "application bugs resolved" },
];

export const skills = {
  "Front-End": ["React.js", "TypeScript", "JavaScript", "Angular", "HTML5", "CSS3"],
  "State Management & Routing": ["Redux", "React Router"],
  "API & Integration": ["REST APIs", "Axios", "WebSocket", "Pusher"],
  Performance: [
    "Lazy Loading",
    "Code Splitting",
    "Pagination",
    "Caching",
    "Performance Optimization",
    "Responsive Design",
  ],
  "Tools & Workflow": ["Git", "Jira", "VS Code", "Agile / Scrum"],
};

export const experience = [
  {
    period: "May 2023 – Nov 2026",
    title: "Senior Associate (Front-End Developer)",
    company: "Genpact",
    project: "Shutterfly – E-Commerce Web Application",
    points: [
      "Optimized frontend performance across e-commerce application pages by implementing code splitting, lazy loading, and cross-browser compatibility improvements, enhancing page responsiveness, user experience, and overall checkout workflows.",
      "Designed, developed, and maintained scalable and responsive user interface modules for albums, photo sharing, and timelines using React.js and TypeScript, ensuring reusable component architecture and consistent functionality across the application.",
      "Integrated RESTful APIs to retrieve, process, and display dynamic application data, ensuring seamless communication between frontend components and backend services while maintaining reliable data handling and user interactions.",
      "Enhanced real-time application functionality by integrating WebSocket and Pusher, enabling dynamic data updates and improving synchronization across interactive components without requiring unnecessary page refreshes.",
      "Investigated, debugged, and resolved complex frontend defects and critical production issues, identifying root causes and implementing effective solutions to maintain application stability and provide a seamless user experience.",
      "Improved application maintainability by developing reusable React components, following TypeScript best practices, participating in peer code reviews, and ensuring consistent coding standards across the frontend codebase.",
      "Supported reliable application deployments through feature flag implementation, A/B testing, and incremental rollout strategies, helping reduce release risks while enabling controlled delivery of new e-commerce features.",
      "Collaborated with backend developers, QA engineers, product owners, and cross-functional Agile teams to understand business requirements, discuss technical solutions, resolve dependencies, and deliver frontend enhancements within sprint timelines.",
      "Participated in Agile/Scrum ceremonies, including sprint planning, daily stand-ups, backlog refinement, and sprint reviews, while using Jira to track development activities, manage defects, and monitor task progress.",
    ],
  },
  {
    period: "Mar 2022 – Apr 2023",
    title: "Junior Front-End Developer",
    company: "Genpact",
    project: "GE Gas Power – SMARTSHOP",
    points: [
      "Developed and maintained responsive frontend components for the SMARTSHOP enterprise application using Angular, JavaScript, TypeScript, HTML5, and CSS3, translating business requirements into functional and user-friendly interfaces.",
      "Worked on equipment tracking and monitoring functionalities, ensuring accurate presentation of equipment-related information and machine-status data across the application.",
      "Integrated REST APIs to retrieve and display dynamic data from backend services, ensuring smooth communication between frontend components and application services.",
      "Investigated and resolved frontend defects and data-display anomalies, improving the reliability, consistency, and usability of the SMARTSHOP application.",
      "Collaborated with backend developers, QA engineers, and business stakeholders to understand application requirements, troubleshoot technical issues, and deliver appropriate frontend solutions.",
      "Participated in Agile/Scrum activities, including sprint planning, backlog refinement, daily stand-ups, and retrospectives, while contributing to development tasks and stakeholder demonstrations.",
    ],
  },
];

export const projects = [
  {
    name: "Movie Booking Website – UpGrad",
    technology: "React.js, JavaScript",
    url: "", // add a live/GitHub link here to make the title clickable
    points: [
      "Built a responsive movie booking application with movie listing, seat selection, and booking confirmation.",
      "Designed modular, reusable React components using component-based architecture to support maintainability.",
    ],
  },
];

export const education = [
  { title: "M.Sc. in Computer Science", meta: "Annamalai University, India · 2023 – 2025" },
  { title: "B.Sc. in Computer Science", meta: "Bharathidasan University, India · 2017 – 2020" },
];

export const certifications = [
  { title: "Post Graduate Certification in Software Engineering (MERN Stack)", meta: "UpGrad · 2021 – 2022" },
  { title: "AWS Certified Cloud Practitioner", meta: "Amazon Web Services · 2026" },
];
