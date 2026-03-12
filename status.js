const express = require("express");
const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    status: "online",
    name: "SagitariusAI",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

module.exports = router;
