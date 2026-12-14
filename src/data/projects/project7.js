const project7 = {
  id: "project7",
  slug: "trust-lens",
  title: "TrustLens: Evidence-Backed Clinical AI and Research Knowledge Graph",
  dates: "Nov 2026",
  summary: "Citation-grounded clinical summaries, checked by a deterministic critic and LLM entailment tests.",
  description: [
    "An evidence-backed AI system over health records and research papers, for patients, physicians and researchers.",
    "SQL and rules decide; the LLM only extracts and phrases, and its output is checked before it is trusted.",
    "Built by a three-person team at the Healthcare Hackathon Bayern in Erlangen. A research prototype on synthetic (Synthea) data, not a medical device."
  ],
  techStack: [
    "python",
    "fastapi",
    "react"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/trustlens.jpg",
  githubUrl: "https://github.com/NavneetKishanS/trust-lens",
  siteUrl: "https://trustlens-site.vercel.app",
  liveUrl: "https://trustlens-eta-self.vercel.app",
  sections: [
    {
      "heading": "Clinical summaries",
      "list": [
        "SQL-computed facts (lab trends, medications, encounters, care plans), with every generated sentence citing fact IDs.",
        "Two-stage verification: a deterministic critic checks numbers, dates and medical terms, then an LLM tests entailment.",
        "Human review for flagged output and new patient-reported symptoms, with rule-based red-flag escalation."
      ]
    },
    {
      "heading": "Research engine",
      "list": [
        "Knowledge graph built from 332 Europe PMC abstracts with establish, critique and sanity-check stages.",
        "Relations require a verbatim quote; accepted edges are labelled consistent, contested or single-source.",
        "Guarded text-to-SQL: sqlglot parsing, whitelisted de-identified views, aggregate results and suppression of counts under 5."
      ]
    },
    {
      "heading": "Governance",
      "list": [
        "Source lineage with model and prompt hash.",
        "SHA-256 hash-chained, tamper-evident audit log."
      ]
    },
    {
      "heading": "Stack",
      "body": [
        "Python, FastAPI, Pydantic, Exasol (DuckDB fallback), Claude on Amazon Bedrock, sqlglot, Next.js, React, TypeScript, pytest, GitHub Actions and Vercel."
      ]
    }
  ],
  gallery: []
};

export default project7;
