const project2 = {
  id: "project2",
  slug: "safari-simulation",
  title: "Safari: Object-Oriented Agent Simulation with Real-Time Pathfinding",
  dates: "Feb 2025 – May 2025",
  summary: "Object-oriented park simulation with autonomous agents, real-time pathfinding and JSON persistence.",
  description: [
    "Developed a 2D top-down management simulation game where players operate a virtual safari park managing animals, tourists, and resources.",
    "Engineered a modular, object-oriented architecture in Python for scalability and maintainability.",
    "Implemented dynamic AI systems and real-time pathfinding for autonomous entity behavior and interactions.",
    "Added a persistent save/load system using JSON serialization and optimized performance for cross-platform deployment with Pygame."
  ],
  techStack: ["python", "gitlab", "json", "ai"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/safari.jpg", // ✅ now works locally + on GitHub Pages
  githubUrl: "https://github.com/NavneetKishanS/safari-game",
  liveUrl: "",
  sections: [],
  gallery: []
};

export default project2;
