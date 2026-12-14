const project10 = {
  id: "project10",
  slug: "pm-kompass",
  title: "PM Kompass: Evidence-Driven Product Requirement Derivation with Human-in-the-Loop Review",
  dates: "Oct 2026",
  summary: "Deterministic evidence-based scoring of requirements, with LLM synthesis and human review.",
  description: [
    "Derives, prioritises and reviews product requirements from customer evidence, with humans in the loop.",
    "Team project for BMW Group's AI for Product Decision Making challenge."
  ],
  techStack: [
    "react",
    "tailwindcss"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/pm_kompass.jpg",
  githubUrl: "https://github.com/NavneetKishanS/ehl-alpha",
  liveUrl: "https://ehl-alpha.vercel.app",
  sections: [
    {
      "heading": "Evidence",
      "list": [
        "Built on 13,771 customer verbatims, sales volumes and customer-study benchmarks.",
        "An Evidence Explorer traces every requirement back to its source.",
        "Workflows across three vehicle lines and six vehicle components."
      ]
    },
    {
      "heading": "Decision workflow",
      "list": [
        "Deterministic requirement scoring, with an LLM layer for summaries and judgement calls.",
        "Product-manager challenge, AI revision and stakeholder review, with a decision trail."
      ]
    },
    {
      "heading": "Stack",
      "body": [
        "Next.js 14, TypeScript and Tailwind CSS, with OpenAI calls that fall back to templated text without a key."
      ]
    }
  ],
  gallery: []
};

export default project10;
