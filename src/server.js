const express = require("express");
const { generateAccessReport } = require("./report");
const config = require("./config");

const app = express();

app.get("/api/access-report", async (req, res, next) => {
  try {
    const report = await generateAccessReport(config.githubOrg);
    res.json(report);
  } catch (error) {
    next(error);
  }
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal Server Error",
  });
});

module.exports = app;
