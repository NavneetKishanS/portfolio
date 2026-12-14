const project14 = {
  id: "project14",
  slug: "mri-reconstruction",
  title: "MRI Reconstruction: Magnetic Resonance Image Reconstruction and k-Space Analysis",
  dates: "Jul 2026 – Aug 2026",
  summary: "Complex-valued inverse FFT reconstruction, with k-space cropping and filtering experiments.",
  description: [
    "A complex-valued MRI reconstruction pipeline examining how sampled k-space maps to image-space anatomy.",
    "Processes a 256 × 256 knee dataset from k-space inspection through inverse Fourier reconstruction.",
    "A signal-processing study on a single supplied dataset, not a clinical reconstruction system."
  ],
  techStack: [
    "java"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/mri_reconstruction.jpg",
  githubUrl: "",
  liveUrl: "",
  sections: [
    {
      "heading": "Reconstruction pipeline",
      "list": [
        "Measured data held as paired real and imaginary arrays, with magnitude, log-magnitude and phase views.",
        "1D and 2D FFT shifts align centred k-space with the transform's indexing convention.",
        "A 2D inverse FFT reconstructs the complex image, and a forward transform checks the round trip."
      ]
    },
    {
      "heading": "Frequency and resolution experiments",
      "list": [
        "A separable sinc filter, examined in both image space and k-space.",
        "Outer-line removal compared with central cropping to study the loss of high spatial frequencies.",
        "64 × 64 central-frequency reconstructions preserved more coherent anatomy than max pooling in this experiment."
      ]
    },
    {
      "heading": "Implementation",
      "body": [
        "Java, Gradle, ImageJ and HDF5."
      ]
    }
  ],
  gallery: []
};

export default project14;
