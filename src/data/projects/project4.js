const project4 = {
  id: "project4",
  slug: "radiology-rag",
  title: "Radiology Differential Diagnosis Assistant: Evidence-Based Reasoning with Retrieval-Augmented Generation",
  dates: "2025",
  summary: "Retrieval-augmented differential diagnosis over FAISS-indexed medical sources, with visible reasoning.",
  description: [
    "Developed an AI-powered diagnostic assistant using Retrieval-Augmented Generation (RAG) for automated differential diagnosis generation.",
    "Integrated a FAISS vector database to enhance semantic retrieval across 10+ medical knowledge sources.",
    "Built an explainable Streamlit interface enabling clinicians to validate AI reasoning chains and outputs."
  ],
  techStack: ["python", "langchain", "mistral", "streamlit"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/radiology_rag.jpg", // ✅ resolves locally + on GitHub Pages
  githubUrl: "https://github.com/NavneetKishanS/radiology-dx-agent",
  liveUrl: "",
  sections: [],
  gallery: []
};

export default project4;
