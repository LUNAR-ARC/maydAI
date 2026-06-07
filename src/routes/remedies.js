const express = require("express");
const router  = express.Router();
const { getClient, MODEL, MAX_TOKENS } = require("../config/anthropic");
const { PROMPTS } = require("../config/prompts");
const { validateTextInput } = require("../middleware/validate");

// POST /api/remedies
router.post("/", validateTextInput, async (req, res, next) => {
  try {
    const { input } = req.body;
    const client = getClient();

    const completion = await client.chat.completions.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [
        { role: "system", content: PROMPTS.remedies },
        { role: "user",   content: input },
      ],
    });

    const text = completion.choices[0]?.message?.content || "";
    res.json({ response: text });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
