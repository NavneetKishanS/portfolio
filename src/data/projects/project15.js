const project15 = {
  id: "project15",
  slug: "encryptic",
  title: "EnCryptic: Vision-Entropy–Driven Cryptographic Key Generation System",
  dates: "Nov 2025",
  summary: "Derives keys by SHA-256 hashing object detections from road-camera frames.",
  description: [
    "Hackathon prototype exploring computer-vision-derived environmental input for adaptive encryption workflows.",
    "An object detector runs on road-camera frames, and the detections are hashed with SHA-256 to form a master key.",
    "Presented with an automotive security use case, business model and technical pitch."
  ],
  techStack: [
    "python",
    "fastapi",
    "react"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/encryptic.jpg",
  githubUrl: "https://github.com/NavneetKishanS/EnCryptic",
  liveUrl: "",
  sections: [
    {
      "heading": "Stack",
      "body": [
        "A FastAPI service running an ONNX detection model, with a Next.js front end."
      ]
    }
  ],
  gallery: []
};

export default project15;
