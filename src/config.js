require("dotenv").config();

const config = {
  githubToken: process.env.GITHUB_TOKEN,
  githubOrg: process.env.GITHUB_ORG,
  port: parseInt(process.env.PORT, 10) || 3000,
};

if (!config.githubToken) {
  throw new Error("GITHUB_TOKEN environment variable is required");
}

if (!config.githubOrg) {
  throw new Error("GITHUB_ORG environment variable is required");
}

module.exports = config;
