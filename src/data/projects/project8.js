const project8 = {
  id: "project8",
  slug: "openup",
  title: "OpenUp: A Trust-Gated Voice Virtual Patient for Clinical History-Taking Simulation",
  dates: "Nov 2026",
  summary: "Real-time ASR–LLM–TTS pipeline with a trust-gated state machine controlling what is disclosed.",
  description: [
    "A real-time voice virtual patient for practising clinical history-taking. Facts surface only when asked, and sensitive ones only once trust is earned.",
    "Built with a team at hackaTUM 2026 for the Avelios Virtual Interview Patient challenge.",
    "A practice prototype with fictional cases that have not been clinically reviewed."
  ],
  techStack: [
    "python"
  ],
  thumbnail: process.env.PUBLIC_URL + "/images/projects/openup.jpg",
  githubUrl: "https://github.com/thienthu149/OpenUp",
  liveUrl: "",
  sections: [
    {
      "heading": "Voice pipeline",
      "list": [
        "Asyncio engine: Silero VAD, faster-whisper, disclosure gate, LLM and sentence-level streaming TTS, over WebSocket to the browser.",
        "Speculative turn-taking drafts the reply after 250 ms of silence and commits at 900 ms; barge-in cancels generation.",
        "About 1 s median to first sound in spoken sessions with local models on an M5 Pro."
      ]
    },
    {
      "heading": "Disclosure and grounding",
      "list": [
        "A deterministic state machine with intent matching and a 0–100 trust score decides what is shared. The LLM only phrases.",
        "Unanswerable medical questions bypass the model; unsupported symptoms, drugs or numbers are blocked before speech."
      ]
    },
    {
      "heading": "Models and behaviour sensing",
      "list": [
        "gpt-4o-mini and ElevenLabs, falling back to Ollama (gemma3:4b) and Piper, under call, token and character budgets.",
        "Opt-in sensing of voice loudness, pitch, pace and facial expression, which feeds the debrief."
      ]
    },
    {
      "heading": "Frontend",
      "body": [
        "Vanilla JavaScript with three.js avatars, an OSCE-style mark sheet, structured JSON history export and an in-browser case builder."
      ]
    }
  ],
  gallery: []
};

export default project8;
