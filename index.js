const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const logPath = process.env.SENSOR_LOG_PATH || path.join(__dirname, "logs.json");
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "4kb" }));

app.get("/", (_req, res) => res.sendFile(path.join(__dirname, "index.html")));

app.post("/api/data", async (req, res) => {
  const { soil, temp } = req.body ?? {};
  if (!Number.isFinite(soil) || !Number.isFinite(temp)) {
    return res.status(400).json({ error: "Numeric soil and temp readings are required." });
  }

  await fs.appendFile(logPath, JSON.stringify({ soil, temp, time: Date.now() }) + "\n");
  res.json({ status: "ok" });
});

app.get("/api/all", async (_req, res) => {
  res.set("Cache-Control", "no-store");
  const log = await fs.readFile(logPath, "utf8").catch((error) => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
  const lines = log.trim().split("\n").filter(Boolean);
  res.json(lines.map((line) => JSON.parse(line)));
});

app.listen(port, () => console.log(`Soil monitor listening on port ${port}`));
