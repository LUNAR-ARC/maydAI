function errorHandler(err, req, res, next) {
  console.error(`[${new Date().toISOString()}] ERROR:`, err.message);

  if (err.status === 400) {
    return res.status(400).json({ error: err.message });
  }

  if (err.message && (err.message.includes("rate_limit") || err.message.includes("429"))) {
    return res.status(429).json({
      error: "Groq API rate limit reached. Please wait a moment and try again.",
    });
  }

  if (err.message && err.message.includes("503")) {
    return res.status(503).json({
      error: "The AI service is temporarily busy. Please try again shortly.",
    });
  }

  if (err.message && err.message.includes("401")) {
    return res.status(500).json({
      error: "Invalid Groq API key. Please check your .env file.",
    });
  }

  res.status(500).json({
    error: "An unexpected error occurred. Please try again.",
  });
}

module.exports = { errorHandler };
