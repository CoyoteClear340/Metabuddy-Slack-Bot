const express = require("express");
const bodyParser = require("body-parser");
const config = require("./config");
const logger = require("./utils/logger");
const { createMcpClient } = require("./mcp/client");
const initSlack = require("./slack/app");
const alertWebhook = require("./webhooks/alerts");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/webhooks/openmetadata", alertWebhook);

const server = app.listen(config.PORT, async () => {
  try {
    logger.info(`MetaBuddy starting on port ${config.PORT}`);

    const mcpClient = await createMcpClient(config);
    app.locals.mcpClient = mcpClient;
    app.locals.config = config;

    const { slackApp: slack, receiver } = await initSlack({
      config,
      logger,
      mcpClient,
    });
    app.use("/slack/events", receiver.app);
    app.locals.slackClient = slack;

    logger.info("MetaBuddy Slack app initialized.");
  } catch (error) {
    logger.error("Startup failed", {
      message: error.message,
      stack: error.stack,
    });
    process.exit(1);
  }
});

const shutdown = () => {
  logger.info("Received shutdown signal, closing services.");
  server.close(() => {
    logger.info("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
