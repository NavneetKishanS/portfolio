const project6 = {
  id: "project6",
  slug: "gnn-path-planning",
  title: "GNN Path Planning: Comparative Analysis of Data-Driven and Classical Search Algorithms",
  dates: "Oct 2025 – Jan 2026",
  summary: "GraphSAGE node saliency guiding A* search, tested for zero-shot transfer to larger grids.",
  description: [
    "Built an end-to-end path planning pipeline using GraphSAGE-based GNNs to learn node-level path saliency from randomized grid environments and A* reference solutions.",
    "Compared classical A* search with learning-guided approaches, including greedy neural decoding and a hybrid “Neural A*” method that integrates GNN predictions into heuristic search.",
    "Evaluated planner reliability, search efficiency, and zero-shot generalization across larger grid sizes, highlighting trade-offs between learned heuristics and classical optimal search methods",
  ],
  techStack: ["python", "pytorch", "pyg"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/gnn_project_cover.jpg", // ✅ now valid JS
  githubUrl: "", // TODO: add repo URL
  liveUrl: "",
  sections: [
    {
      "heading": "Method",
      "list": [
        "Randomised obstacle maps with A* reference solutions, converted to graphs.",
        "A GraphSAGE network predicts node-level path saliency.",
        "Two inference modes: greedy decoding, and a hybrid Neural A* that adds the learned signal to the A* score."
      ]
    },
    {
      "heading": "Findings",
      "list": [
        "Greedy decoding can be brittle.",
        "The hybrid keeps the reliability of A* while expanding fewer nodes.",
        "Per-node accuracy is a poor proxy for reconstructing a feasible path."
      ]
    },
    {
      "heading": "Generalisation and limits",
      "body": [
        "Guidance learned on small grids is transferred zero-shot to much larger ones; results depend on the training distribution and lose theoretical optimality guarantees."
      ]
    }
  ],
  gallery: []
};

export default project6;
