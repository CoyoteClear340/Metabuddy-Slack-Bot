const { App, ExpressReceiver } = require("@slack/bolt");
const commands = require("./commands");
const actions = require("./actions");
const modals = require("./modals");

module.exports = async function initSlack({ config, logger, mcpClient }) {
  const receiver = new ExpressReceiver({
    signingSecret: config.SLACK_SIGNING_SECRET,
    endpoints: "/",
  });

  const slackApp = new App({
    token: config.SLACK_BOT_TOKEN,
    appToken: config.SLACK_APP_TOKEN,
    receiver,
    logger,
  });

  commands.register(slackApp, { config, logger, mcpClient });
  actions.register(slackApp, { config, logger, mcpClient });
  modals.register(slackApp, { config, logger, mcpClient });

  return { slackApp, receiver };
};
