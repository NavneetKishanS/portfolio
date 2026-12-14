const project9 = {
  id: "project9",
  slug: "cathlab-companion",
  title: "CathLab Companion: A Simulation-Trained Vision-Language-Action System for Robotic Instrument Handover",
  dates: "Oct 2026",
  summary: "Vision-language step tracking and a simulation-trained policy loop for robotic instrument handover.",
  description: [
    "A learning robot assistant for the cardiac cath lab: it follows the procedure and has the next instrument ready before anyone asks.",
    "Team project for the Siemens Healthineers challenge C2 (Teach the Robot) at the AI and Robotics Hackathon 2026, Erlangen.",
    "I worked on the awareness engine: a procedure model, vision-language step tracking and a propose-and-confirm assistant.",
    "Research prototype, simulation only. Not a medical device."
  ],
  techStack: [
    "python",
    "pytorch",
    "fastapi"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/cathlab_companion.jpg",
  githubUrl: "https://github.com/Rakeshdharan/vla-cathlab-companion",
  siteUrl: "https://cathlab-companion-site.vercel.app",
  liveUrl: "",
  sections: [
    {
      "heading": "How it works",
      "list": [
        "Camera frames go to a vision-language model, which tracks the procedure step.",
        "A state machine picks the next instrument, so the robot never offers an object it was not trained on.",
        "The robot asks first and hands over only after a confirmation."
      ]
    },
    {
      "heading": "Learning loop",
      "list": [
        "Expert demonstrations become versioned robot skills through simulation.",
        "Failures drive 48 targeted episodes for retraining, and a new model is released only if it passes a statistical gate.",
        "A 24-cell cross-physics benchmark measures how policies transfer between simulators."
      ]
    },
    {
      "heading": "Measured results",
      "list": [
        "The scripted expert succeeds in all tested engines; the best in-domain SmolVLA reaches 43%, and 38% on robosuite.",
        "Policies trained in one engine transfer poorly to others.",
        "On synthetic clips the step engine ends on the right step for 8 of 13."
      ]
    }
  ],
  gallery: []
};

export default project9;
