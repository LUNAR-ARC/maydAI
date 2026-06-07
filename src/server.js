require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const path = require("path");

const { apiLimiter } = require("./middleware/rateLimiter");
const { errorHandler } = require("./middleware/errorHandler");

const pharmacyRouter = require("./routes/pharmacy");
const scannerRouter  = require("./routes/scanner");
const remediesRouter = require("./routes/remedies");
const urgentRouter   = require("./routes/urgent");
const mindRouter     = require("./routes/mind");

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));

const allowedOrigin = process.env.ALLOWED_ORIGIN || `http://localhost:${PORT}`;
app.use(cors({
  origin: allowedOrigin,
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, "../public")));

app.use("/api", apiLimiter);

app.use("/api/pharmacy", pharmacyRouter);
app.use("/api/scanner",  scannerRouter);
app.use("/api/remedies", remediesRouter);
app.use("/api/urgent",   urgentRouter);
app.use("/api/mind",     mindRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n  maydAI backend running → http://localhost:${PORT}`);
  console.log(`  Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`  Groq key set: ${Boolean(process.env.GROQ_API_KEY)}\n`);
});

module.exports = app;
