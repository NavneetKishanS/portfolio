const project11 = {
  id: "project11",
  slug: "pathnet",
  title: "PathNet: A Multi-Tier Provenance Knowledge Graph for Rare-Disease Mechanism Discovery",
  dates: "Oct 2026",
  summary: "Provenance-graded knowledge graph linking rare diseases by shared biological mechanism.",
  description: [
    "A multi-tier provenance knowledge graph for discovering shared mechanisms across rare diseases.",
    "Built in four days by a four-person team for the Hack-Nation Challenge 05 rare-disease atlas competition."
  ],
  techStack: [
    "python",
    "react"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/pathnet.jpg",
  githubUrl: "https://github.com/NavneetKishanS/path-net",
  liveUrl: "",
  sections: [
    {
      "heading": "Evidence pipeline",
      "list": [
        "A curated, labelled gold-standard set of research claims feeding a provider-agnostic LLM extraction pipeline.",
        "A five-table evidence graph in which each edge traces to its source quote and carries an A–D strength tier.",
        "Claim reconciliation, mechanism-first clustering and confidence-scored bridge-edge inference."
      ]
    },
    {
      "heading": "Explorer",
      "list": [
        "Next.js and React front end with a Cytoscape.js graph.",
        "Click any edge to read its evidence, and switch between role-based views."
      ]
    },
    {
      "heading": "Backend",
      "body": [
        "Supabase and Postgres with row-level-security role access."
      ]
    }
  ],
  gallery: []
};

export default project11;
