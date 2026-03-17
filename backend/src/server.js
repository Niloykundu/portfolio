const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

dotenv.config({ path: path.resolve(__dirname, "..", ".env") });
const config = require("./config");
const { connectDb, ensureAdmin } = require("./db");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const { getPublicProfile } = require("./controllers/profile");
const worksRoutes = require("./routes/works");
const contactRoutes = require("./routes/contact");

const app = express();

app.use(helmet());
app.use(express.json({ limit: "2mb" }));

const allowedOrigins = config.corsOrigins;
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (allowedOrigins.length === 0) return cb(new Error("CORS not configured"));
    if (allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error("Origin not allowed"));
  },
  credentials: true
}));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: config.authRateLimit,
  standardHeaders: true,
  legacyHeaders: false
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: config.contactRateLimit,
  standardHeaders: true,
  legacyHeaders: false
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/api/public/profile", getPublicProfile);

app.use("/api/auth/login", authLimiter);
app.use("/api/contact", contactLimiter);

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/works", worksRoutes);
app.use("/api/contact", contactRoutes);

app.use((err, req, res, next) => {
  if (err && err.message && err.message.includes("Only image or video")) {
    return res.status(400).json({ message: err.message });
  }
  if (err && err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: `File too large. Max ${config.uploadMaxMb}MB` });
  }
  if (err && err.message && err.message.includes("CORS")) {
    return res.status(403).json({ message: "CORS blocked" });
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
});

async function start() {
  config.assertRequired();
  await connectDb();
  await ensureAdmin();
  app.listen(config.port, () => {
    console.log(`API listening on port ${config.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
