const crypto = require("crypto");
const config = require("../config");

function validateSlackCommand(text) {
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    throw new Error("Slack command text is required.");
  }
  return text.trim();
}

function verifyWebhookSignature(req) {
  const expected =
    req.headers["x-openmetadata-signature"] || req.headers["x-signature"];
  if (!expected) {
    throw new Error("Missing webhook signature header.");
  }

  const payload = JSON.stringify(req.body);
  const computed = crypto
    .createHmac("sha256", config.WEBHOOK_SECRET)
    .update(payload)
    .digest("hex");

  if (computed !== expected) {
    throw new Error("Invalid webhook signature.");
  }
  return true;
}

module.exports = {
  validateSlackCommand,
  verifyWebhookSignature,
};
