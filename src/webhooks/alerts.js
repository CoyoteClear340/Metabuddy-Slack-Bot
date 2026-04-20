const express = require("express");
const logger = require("../utils/logger");
const config = require("../config");
const { verifyWebhookSignature } = require("../utils/validators");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    verifyWebhookSignature(req);
    const event = req.body;
    const slackChannel = config.SLACK_DEFAULT_CHANNEL;

    const message = `:rotating_light: *OpenMetadata Alert*\n*Test:* ${event.testName || event.alertName || "Unknown"}\n*Table:* ${event.tableName || event.table || "Unknown"}\n*Severity:* ${event.severity || "medium"}`;

    const actions = [
      {
        type: "button",
        text: { type: "plain_text", text: "View Alert" },
        url: event.url || config.PUBLIC_URL,
        action_id: "view_alert",
      },
    ];

    const payload = {
      channel: slackChannel,
      text: message,
      blocks: [
        { type: "section", text: { type: "mrkdwn", text: message } },
        { type: "actions", elements: actions },
      ],
    };

    if (req.app && req.app.locals && req.app.locals.slackClient) {
      await req.app.locals.slackClient.client.chat.postMessage(payload);
    }

    logger.info("Webhook alert posted to Slack channel", {
      channel: slackChannel,
    });
    res.status(202).send({ status: "received" });
  } catch (error) {
    logger.error("Webhook failed", { message: error.message });
    res.status(400).send({ error: error.message });
  }
});

module.exports = router;
