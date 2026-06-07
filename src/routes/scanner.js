const express = require("express");
const router  = express.Router();
const multer  = require("multer");
const { getClient, VISION_MODEL, MAX_TOKENS } = require("../config/anthropic");
const { PROMPTS } = require("../config/prompts");
const { scannerLimiter } = require("../middleware/rateLimiter");

// Store image in memory — no disk writes
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Build the user message content array based on mode
function buildUserContent(mode, file, description) {
  const imageContent = file
    ? {
        type: "image_url",
        image_url: {
          url: `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
        },
      }
    : null;

  if (mode === "describe_only") {
    return [
      {
        type: "text",
        text: `Please identify this medicine based on the following description provided by the user:\n\n${description}`,
      },
    ];
  }

  if (mode === "scan_and_describe") {
    return [
      imageContent,
      {
        type: "text",
        text: `Please identify this medicine. I have also provided additional details that may help clarify what is hard to read in the image:\n\n${description}`,
      },
    ];
  }

  // scan_only (default)
  return [
    imageContent,
    {
      type: "text",
      text: "Please identify this medicine and provide complete information based on the image.",
    },
  ];
}

// POST /api/scanner
router.post(
  "/",
  scannerLimiter,
  upload.single("image"),
  async (req, res, next) => {
    try {
      const mode        = req.body.mode || "scan_only";
      const description = (req.body.description || "").trim();

      // Validate inputs per mode
      if (mode === "scan_only" || mode === "scan_and_describe") {
        if (!req.file) {
          return res.status(400).json({ error: "An image is required for this scan mode." });
        }
      }
      if (mode === "describe_only") {
        if (!description) {
          return res.status(400).json({ error: "A description is required when no image is provided." });
        }
      }
      if (mode === "scan_and_describe" && !description) {
        return res.status(400).json({ error: "Please provide a description to use alongside the image." });
      }

      const client      = getClient();
      const userContent = buildUserContent(mode, req.file, description);

      const completion = await client.chat.completions.create({
        model: VISION_MODEL,
        max_tokens: MAX_TOKENS,
        messages: [
          { role: "system", content: PROMPTS.scanner },
          { role: "user",   content: userContent },
        ],
      });

      const text = completion.choices[0]?.message?.content || "";
      res.json({ response: text });
    } catch (err) {
      next(err);
    }
  }
);

module.exports = router;
