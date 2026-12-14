const project1 = {
  id: "project1",
  slug: "medledger",
  title: "MedLedger: A Secure, Modular EHR System Integrating FHIR Standards and Blockchain Auditability",
  dates: "Mar 2025 – May 2025",
  summary: "FHIR-based EHR microservices with Ethereum audit logging and Isolation Forest anomaly detection.",
  description: [
    "A secure, modular Electronic Health Record system integrating HL7 FHIR, blockchain audit logging and ML anomaly detection, deployed as containerised microservices.",
    "Bachelor's thesis at ELTE, presented at the 2025 TDK Student Scientific Conference (Special Mention, Software Technology Division)."
  ],
  techStack: ["python", "fastapi", "react", "docker", "mongodb", "ethereum"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/medLedger_logo.png", // ✅ now valid JS
  githubUrl: "https://github.com/NavneetKishanS/medledger",
  liveUrl: "",
  sections: [
    {
      "heading": "Architecture",
      "list": [
        "HL7 FHIR exchange through HAPI FHIR for interoperable health data.",
        "Ethereum smart contracts (Hardhat) that log patient data actions for tamper-evident auditing.",
        "Dual persistence: the FHIR server holds clinical records, MongoDB holds analytics and auditing.",
        "Docker Compose orchestration for reproducible local and cloud deployment."
      ]
    },
    {
      "heading": "Security and analytics",
      "list": [
        "Isolation Forest anomaly detection on patient vital-sign streams.",
        "JWT-authenticated, role-based dashboards for patients, doctors and administrators.",
        "Aligned with GDPR and HIPAA practices through encrypted communication and scoped access."
      ]
    },
    {
      "heading": "Interface",
      "list": [
        "React and Bootstrap dashboards, timeline views and downloadable health reports."
      ]
    }
  ],
  gallery: []
};

export default project1;
