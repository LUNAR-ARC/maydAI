function validateTextInput(req, res, next) {
  const { input } = req.body;

  if (!input || typeof input !== "string") {
    return res.status(400).json({ error: "Input text is required." });
  }

  const trimmed = input.trim();

  if (trimmed.length === 0) {
    return res.status(400).json({ error: "Input cannot be empty." });
  }

  if (trimmed.length > 2000) {
    return res
      .status(400)
      .json({ error: "Input is too long. Please keep it under 2000 characters." });
  }

  req.body.input = trimmed;
  next();
}

function validateImageUpload(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ error: "No image file provided." });
  }

  const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
  if (!allowedMimes.includes(req.file.mimetype)) {
    return res
      .status(400)
      .json({ error: "Unsupported file type. Please upload JPG, PNG, WEBP, or HEIC." });
  }

  const maxSizeBytes = 5 * 1024 * 1024; // 5 MB
  if (req.file.size > maxSizeBytes) {
    return res.status(400).json({ error: "Image is too large. Maximum size is 5 MB." });
  }

  next();
}

module.exports = { validateTextInput, validateImageUpload };
