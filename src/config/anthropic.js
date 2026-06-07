const Groq = require("groq-sdk");

let client = null;

function getClient() {
  if (!client) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is not set in environment variables");
    }
    client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return client;
}

// Primary model for text — fast and capable
const MODEL = "llama-3.3-70b-versatile";

// Vision model for the scanner tab
const VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";

const MAX_TOKENS = 1024;

module.exports = { getClient, MODEL, VISION_MODEL, MAX_TOKENS };
