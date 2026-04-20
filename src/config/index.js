const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const required = [
  "SLACK_BOT_TOKEN",
  "SLACK_SIGNING_SECRET",
  "SLACK_APP_TOKEN",
  "OPENMETADATA_HOST",
  "OPENMETADATA_API_PATH",
  "OPENMETADATA_JWT_TOKEN",
  "MCP_SERVER_URL",
  "WEBHOOK_SECRET",
  "PUBLIC_URL",
];

if (process.env.NODE_ENV !== "test") {
  required.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  });
}

module.exports = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 3000,
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  SLACK_BOT_TOKEN: process.env.SLACK_BOT_TOKEN,
  SLACK_SIGNING_SECRET: process.env.SLACK_SIGNING_SECRET,
  SLACK_APP_TOKEN: process.env.SLACK_APP_TOKEN,
  SLACK_DEFAULT_CHANNEL: process.env.SLACK_DEFAULT_CHANNEL || "#data-alerts",
  OPENMETADATA_HOST: process.env.OPENMETADATA_HOST,
  OPENMETADATA_API_PATH: process.env.OPENMETADATA_API_PATH,
  OPENMETADATA_JWT_TOKEN: process.env.OPENMETADATA_JWT_TOKEN,
  OPENMETADATA_USERNAME: process.env.OPENMETADATA_USERNAME,
  OPENMETADATA_PASSWORD: process.env.OPENMETADATA_PASSWORD,
  MCP_ENABLED: process.env.MCP_ENABLED === "true",
  MCP_SERVER_URL: process.env.MCP_SERVER_URL,
  MCP_TIMEOUT: Number(process.env.MCP_TIMEOUT || 30000),
  MCP_RETRY_ATTEMPTS: Number(process.env.MCP_RETRY_ATTEMPTS || 3),
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  ENABLE_AI_ENHANCEMENTS: process.env.ENABLE_AI_ENHANCEMENTS === "true",
  SEMANTIC_SEARCH_ENABLED: process.env.SEMANTIC_SEARCH_ENABLED === "true",
  WEBHOOK_SECRET: process.env.WEBHOOK_SECRET,
  PUBLIC_URL: process.env.PUBLIC_URL,
};
