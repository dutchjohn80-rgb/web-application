import portfolio1 from "../assets/img/portfolio/health web.webp"
import portfolio2 from "../assets/img/portfolio/task manager.webp"
import portfolio4 from "../assets/img/portfolio/flutter.webp"

export const projects = [
  {
    slug: "health-web-app",
    title: "Health Web App",
    desc: "A patient-focused web platform built with React and Laravel API integrations for scheduling, dashboards, and reporting.",
    category: "Healthcare",
    year: "2025",
    image: portfolio1,
    tags: ["React", "Laravel API", "Dashboard"],
    filters: ["development", "digital"],
    client: "Private Clinic",
    duration: "8 weeks",
    overview:
      "The goal was to replace fragmented manual workflows with a clean digital system for appointments, patient status tracking, and simple operational reports.",
    challenge:
      "The clinic needed a fast interface for staff, strong mobile responsiveness, and a backend structure that could scale as new departments were added.",
    solution:
      "I designed the frontend in React, connected it to Laravel APIs, and organized the system around reusable UI blocks and clear data flows for appointments, patients, and summaries.",
    result:
      "The team gained a faster workflow, improved visibility into patient queues, and a better foundation for future health-tech features.",
    highlights: [
      "Responsive scheduling dashboard for admins and staff",
      "API-connected patient and appointment management",
      "Reusable components for easier feature expansion",
    ],
    liveUrl: "#contact",
  },
  {
    slug: "task-manager-app",
    title: "Task Manager App",
    desc: "A productivity tool for teams that need simple task planning, clean status views, and better accountability.",
    category: "Productivity",
    year: "2024",
    image: portfolio2,
    tags: ["React", "UX", "State Management"],
    filters: ["creative", "strategy"],
    client: "Internal Team Tool",
    duration: "4 weeks",
    overview:
      "This project focused on making task tracking feel lightweight, visual, and easy to use across desktop and mobile devices.",
    challenge:
      "The existing approach was too cluttered and did not help users prioritize urgent work or monitor task progress quickly.",
    solution:
      "I built a simple, modern interface with clear cards, status grouping, and reusable state logic to support fast interaction and maintainability.",
    result:
      "The final product made task updates faster and gave users a clearer view of work in progress.",
    highlights: [
      "Simple task flows and status grouping",
      "Mobile-friendly interface with clear hierarchy",
      "Reusable state and UI patterns for scaling",
    ],
    liveUrl: "#contact",
  },
  {
    slug: "flutter-mobile-app",
    title: "Flutter Mobile App",
    desc: "A cross-platform mobile application with polished UI and API-driven content for users on Android and iOS.",
    category: "Mobile",
    year: "2025",
    image: portfolio4,
    tags: ["Flutter", "API Integration", "Mobile UX"],
    filters: ["digital", "development"],
    client: "Growing Startup",
    duration: "6 weeks",
    overview:
      "The app was built to give users a fast, modern mobile experience while keeping the codebase manageable for future releases.",
    challenge:
      "The startup needed one product experience across platforms without doubling development effort or sacrificing interface quality.",
    solution:
      "I created a Flutter app with reusable screens, API-connected data layers, and a UI system designed for consistency across devices.",
    result:
      "The team launched a strong cross-platform experience with room to add features quickly in later iterations.",
    highlights: [
      "Cross-platform codebase for Android and iOS",
      "Clean onboarding and structured screen flows",
      "API-ready architecture for future features",
    ],
    liveUrl: "#contact",
  },
]
