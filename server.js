const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
app.use(helmet());
app.use(express.json({ limit: "32kb" }));

const allowedOrigins = [
  "https://snapsaveinsta.lovable.app",
  ...(process.env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean)
];

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error("Origin not allowed"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.get("/", (_req, res) => {
  res.json({ name: "SnapSave API", status: "online" });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

function isHttpUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

app.post("/extract", async (req, res) => {
  const { url } = req.body || {};

  if (!url || !isHttpUrl(url)) {
    return res.status(400).json({
      success: false,
      error: "A valid public http(s) URL is required."
    });
  }

  // Connect a permitted media provider here.
  // The provider should only return media the user is authorized to download.
  return res.status(501).json({
    success: false,
    error: "Extraction provider is not configured yet.",
    sourceUrl: url
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, error: "Internal server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`SnapSave API listening on port ${PORT}`);
});
