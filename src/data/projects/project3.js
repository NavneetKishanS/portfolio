const project3 = {
  id: "project3",
  slug: "labyrinth",
  title: "Labyrinth: Procedural Maze Game with a Relational Persistence Layer",
  dates: "Dec 2024 – Dec 2024",
  summary: "Java Swing maze game with procedural generation, limited visibility and JDBC-backed high scores.",
  description: [
    "Engineered a Java-based Labyrinth game using Swing GUI with object-oriented design patterns for modularity and scalability.",
    "Implemented dynamic maze generation, player visibility constraints, and real-time dragon movement logic.",
    "Integrated a MySQL database using JDBC to persist player progress, compute high scores, and optimize query performance for real-time data retrieval."
  ],
  techStack: ["java", "mysql", "jdbc"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/labyrinth.jpg", // ✅ works locally + on GitHub Pages
  githubUrl: "https://github.com/NavneetKishanS/labyrinth-java-swing-game",
  liveUrl: "",
  sections: [],
  gallery: []
};

export default project3;
