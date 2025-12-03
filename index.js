
const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());

app.post("/api/data", (req, res) => {
  const data = req.body;
  fs.appendFileSync("logs.json", JSON.stringify({ ...data, time: Date.now() }) + "\n");
  res.json({ status: "ok" });
});

app.get("/api/all", (req, res) => {
  if (!fs.existsSync("logs.json")) return res.json([]);
  const lines = fs.readFileSync("logs.json", "utf8").trim().split("\n").map(JSON.parse);
  res.json(lines);
});

app.listen(3000, () => console.log("Server running on :3000"));
