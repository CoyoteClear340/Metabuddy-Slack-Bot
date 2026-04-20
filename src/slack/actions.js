const formatters = require("./formatters");
const qualityService = require("../services/quality");
const lineageService = require("../services/lineage");
const governanceService = require("../services/governance");

function register(app, context) {
  app.action("view_details", async ({ ack, action, respond }) => {
    await ack();
    await respond({ text: `Fetching details for *${action.value}*...` });
  });

  app.action("export_csv", async ({ ack, action, respond }) => {
    await ack();
    await respond({ text: `Preparing CSV export for *${action.value}*.` });
  });

  app.action("view_lineage", async ({ ack, action, respond }) => {
    await ack();
    await respond({
      text: `Open lineage view: ${action.url || "OpenMetadata dashboard"}`,
    });
  });

  app.action("export_mermaid", async ({ ack, action, respond }) => {
    await ack();
    const payload = JSON.parse(action.value);
    const exportText = await lineageService.generateMermaid(
      payload.fqn,
      context,
    );
    await respond({
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: "*Mermaid lineage export*" },
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: `
\
${exportText}
\
`,
          },
        },
      ],
    });
  });

  app.action("apply_fix", async ({ ack, action, respond }) => {
    await ack();
    const payload = JSON.parse(action.value);
    const result = await qualityService.applyFix(payload, context);
    await respond({ text: result.text });
  });

  app.action("schedule_fix", async ({ ack, action, respond }) => {
    await ack();
    await respond({ text: `Scheduling fix workflow for *${action.value}*...` });
  });

  app.action("create_jira", async ({ ack, action, respond }) => {
    await ack();
    await respond({
      text: `Creating Jira ticket for *${action.value}* (placeholder).`,
    });
  });

  app.action("apply_pii_tags", async ({ ack, action, body, client }) => {
    await ack();
    const metadata = action.value;
    await client.views.open({
      trigger_id: body.trigger_id,
      view: {
        type: "modal",
        callback_id: "confirm_pii_tags",
        private_metadata: metadata,
        title: { type: "plain_text", text: "Confirm PII Tagging" },
        submit: { type: "plain_text", text: "Tag" },
        close: { type: "plain_text", text: "Cancel" },
        blocks: [
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `You are tagging ${JSON.parse(metadata).count} candidate columns as PII.Sensitive.`,
            },
          },
          {
            type: "input",
            block_id: "confirmation",
            element: {
              type: "plain_text_input",
              action_id: "value",
              placeholder: { type: "plain_text", text: "Add optional comment" },
            },
            label: { type: "plain_text", text: "Comment" },
            optional: true,
          },
        ],
      },
    });
  });
}

module.exports = { register };
