import serviceImage from "../assets/img/services/services-1.webp"

export const services = [
  {
    slug: "frontend-development",
    title: "Frontend Development",
    tagline: "React Interfaces",
    summary:
      "Modern frontend systems with strong UX, clean component architecture, and reliable API integration.",
    image: serviceImage,
    price: "Starting at $900",
    delivery: "2 to 4 weeks",
    points: [
      "Responsive landing pages and dashboards",
      "Reusable React component systems",
      "Clean API-driven interfaces",
      "Performance-focused implementation",
    ],
    workflow: [
      "Discovery and interface planning",
      "Wireframe and UI direction",
      "Component implementation and QA",
      "Launch support and refinements",
    ],
    tools: ["React", "Vite", "Tailwind CSS", "REST APIs"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    tagline: "Flutter Builds",
    summary:
      "Cross-platform mobile apps that feel fast, polished, and ready to grow with your product.",
    image: serviceImage,
    price: "Starting at $1,200",
    delivery: "3 to 6 weeks",
    points: [
      "Flutter apps for Android and iOS",
      "Consistent UI systems and navigation",
      "API integration and data handling",
      "Support for launch-ready builds",
    ],
    workflow: [
      "Product goals and screen planning",
      "UI structure and reusable widgets",
      "Feature development and testing",
      "Deployment guidance and polish",
    ],
    tools: ["Flutter", "Dart", "REST APIs", "Firebase"],
  },
  {
    slug: "backend-api-integration",
    title: "Backend API Integration",
    tagline: "Laravel APIs",
    summary:
      "Practical backend integrations and Laravel-powered APIs that support real business workflows.",
    image: serviceImage,
    price: "Starting at $700",
    delivery: "2 to 5 weeks",
    points: [
      "Laravel API development and updates",
      "Authentication and data flows",
      "Frontend-to-backend integration",
      "Business logic cleanup and expansion",
    ],
    workflow: [
      "Audit of current backend structure",
      "Endpoint design and contract alignment",
      "Integration and validation",
      "Documentation and handoff",
    ],
    tools: ["Laravel", "MySQL", "Postman", "JWT/Auth"],
  },
]
