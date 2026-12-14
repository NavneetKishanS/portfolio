const project5 = {
  id: "project5",
  slug: "rabin-cryptosystem",
  title: "Rabin Cryptosystem: Factorisation-Based Public-Key Encryption and Digital Signatures",
  dates: "May 2024 – Jun 2024",
  summary: "Factorisation-hard encryption and signatures using Blum primes and the Chinese Remainder Theorem.",
  description: [
    "Developed an advanced cryptographic system implementing the Rabin Cryptosystem and Digital Signature Algorithm using Python and SageMath.",
    "Utilized asymmetric encryption based on the computational hardness of integer factorization, generating Blum primes and secure key pairs.",
    "Implemented encryption, decryption, and verification with the Chinese Remainder Theorem for efficient computation and accuracy.",
    "Applied randomized hashing and quadratic residue checks to ensure integrity and authenticity in digital signatures."
  ],
  techStack: ["python", "sagemath", "cryptography"],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/rabin.jpg", // ✅ resolves locally + on GitHub Pages
  githubUrl: "https://github.com/NavneetKishanS/rabin-cryptosystem",
  liveUrl: "",
  sections: [],
  gallery: []
};

export default project5;
