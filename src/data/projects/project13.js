const project13 = {
  id: "project13",
  slug: "paperlens",
  title: "PaperLens: Autonomous LLM Agent for Machine Learning Research Reproducibility",
  dates: "Sep 2026",
  summary: "Autonomous LLM agent that reruns paper experiments and verifies metrics within ±5% tolerance.",
  description: [
    "An autonomous agent that tests machine learning research claims end to end, from paper PDF to verified metric.",
    "Team buildathon project, evaluated on DistilBERT (GLUE), fastText and a GNN path-planning paper."
  ],
  techStack: [
    "python"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/paperlens.jpg",
  githubUrl: "https://github.com/suleman1412/buildathon-claude",
  liveUrl: "",
  sections: [
    {
      "heading": "Pipeline",
      "list": [
        "Parses the paper into a typed record: repository, dataset, metric and claimed value.",
        "Clones and installs the repository, then infers the evaluation command from its structure.",
        "Feeds errors back to the model for up to 5 retries, with token budgeting and a per-run spend cap.",
        "Scores pass or fail within ±5% of the claimed value."
      ]
    },
    {
      "heading": "Reporting and limits",
      "list": [
        "A dashboard shows claimed against reproduced values, pass rate and cost.",
        "Downsampled or manually verified results are logged with notes, never fabricated.",
        "Documented failure modes: deprecated CLI flags, restricted datasets and GPU-scale compute."
      ]
    }
  ],
  gallery: []
};

export default project13;
