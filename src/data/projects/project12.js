const project12 = {
  id: "project12",
  slug: "mend",
  title: "Mend: Self-Healing Data Pipeline Agent",
  dates: "Sep 2026",
  summary: "Deterministically orchestrated LLM agent with self-critique and hash-bound human approval.",
  description: [
    "An agent that detects schema drift in data pipelines, diagnoses the root cause, critiques its own fix and waits for human approval before changing data.",
    "Team project designed to avoid the unbounded loops common in naive LLM agents."
  ],
  techStack: [
    "python",
    "react"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/mend.jpg",
  githubUrl: "https://github.com/NavneetKishanS/self-healing-data-pipeline",
  liveUrl: "",
  sections: [
    {
      "heading": "Architecture",
      "list": [
        "Python enforces a fixed 11-step incident workflow; the LLM is a bounded reasoning component, never the scheduler.",
        "Zero-token detection: every batch is type-validated on arrival with no model call.",
        "Diagnosis and adversarial critique run as separate calls; disagreement halts the run.",
        "Approval is bound to the incident ID and a cryptographic hash of the exact fix."
      ]
    },
    {
      "heading": "Reliability",
      "list": [
        "At most 8 tool calls and 3 model calls per incident.",
        "Three terminal states: fixed, needs_human and gave_up.",
        "Fixes apply to an isolated copy, and reruns re-validate row counts and schema."
      ]
    },
    {
      "heading": "Agent memory",
      "list": [
        "Episodic incident memory plus a procedural graph.",
        "Verified repairs become fast paths on a cheaper model tier; rejected fixes are pruned."
      ]
    },
    {
      "heading": "Stack",
      "body": [
        "Python, Flask, OpenRouter, AG-UI and CopilotKit, Auth0, Slack approvals, Exa retrieval and pytest."
      ]
    }
  ],
  gallery: []
};

export default project12;
