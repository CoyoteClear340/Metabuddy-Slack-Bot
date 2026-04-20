const { ACTION_IDS } = require("../config/constants");
const qualityService = require("../services/quality");
const governanceService = require("../services/governance");

function createQualityModal() {
  return {
    type: "modal",
    callback_id: "create_quality_test",
    title: { type: "plain_text", text: "Create Quality Test" },
    submit: { type: "plain_text", text: "Create" },
    close: { type: "plain_text", text: "Cancel" },
    blocks: [
      {
        type: "input",
        block_id: "test_name",
        element: { type: "plain_text_input", action_id: "value" },
        label: { type: "plain_text", text: "Test Name" },
      },
      {
        type: "input",
        block_id: "table",
        element: {
          type: "plain_text_input",
          action_id: "value",
          placeholder: { type: "plain_text", text: "customer_orders" },
        },
        label: { type: "plain_text", text: "Table (FQN)" },
      },
      {
        type: "input",
        block_id: "test_type",
        element: {
          type: "static_select",
          action_id: "value",
          options: [
            {
              text: { type: "plain_text", text: "Null Check" },
              value: "null_check",
            },
            {
              text: { type: "plain_text", text: "Uniqueness" },
              value: "uniqueness",
            },
            {
              text: { type: "plain_text", text: "Freshness" },
              value: "freshness",
            },
            {
              text: { type: "plain_text", text: "Custom SQL" },
              value: "custom_sql",
            },
          ],
        },
        label: { type: "plain_text", text: "Test Type" },
      },
      {
        type: "input",
        block_id: "parameters",
        element: {
          type: "plain_text_input",
          action_id: "value",
          multiline: true,
        },
        label: { type: "plain_text", text: "Parameters / SQL" },
      },
      {
        type: "input",
        block_id: "schedule",
        element: {
          type: "plain_text_input",
          action_id: "value",
          placeholder: {
            type: "plain_text",
            text: "cron(0 2 * * *) or on demand",
          },
        },
        label: { type: "plain_text", text: "Schedule" },
      },
    ],
  };
}

function register(app, context) {
  app.view(
    "create_quality_test",
    async ({ ack, view, body, client, logger }) => {
      await ack();
      const values = view.state.values;
      const payload = {
        testName: values.test_name.value.value,
        tableFqn: values.table.value.value,
        testType: values.test_type.value.selected_option.value,
        parameters: values.parameters.value.value,
        schedule: values.schedule.value.value,
      };

      try {
        await qualityService.createQualityTest(payload, context);
        await client.chat.postMessage({
          channel: body.user.id,
          text: `✅ Quality test *${payload.testName}* created for ${payload.tableFqn}.`,
        });
      } catch (error) {
        logger.error("Quality modal submit failed", error);
        await client.chat.postMessage({
          channel: body.user.id,
          text: `:warning: Failed to create quality test: ${error.message}`,
        });
      }
    },
  );

  app.action("create_quality_test_button", async ({ ack, body, client }) => {
    await ack();
    await client.views.open({
      trigger_id: body.trigger_id,
      view: createQualityModal(),
    });
  });

  app.view("confirm_pii_tags", async ({ ack, view, body, client, logger }) => {
    await ack();
    const comment = view.state.values.confirmation.value.value;
    const privateMetadata = view.private_metadata
      ? JSON.parse(view.private_metadata)
      : {};
    const user = body.user.id;
    try {
      await governanceService.applyPiiTags(
        {
          tags: [{ tagFQN: "PII.Sensitive" }],
          entities: privateMetadata.items || [],
          tableFqn:
            privateMetadata.items?.[0]?.tableFqn ||
            privateMetadata.items?.[0]?.table ||
            "unknown",
        },
        { mcpClient: context.mcpClient, config: context.config },
      );
      await client.chat.postMessage({
        channel: user,
        text: `🏷️ PII tagging confirmed. ${comment ? `Note: ${comment}` : ""}`,
      });
    } catch (error) {
      logger.error("Failed to apply PII tags", error);
      await client.chat.postMessage({
        channel: user,
        text: `:warning: Failed to apply PII tags: ${error.message}`,
      });
    }
  });
}

module.exports = { register, createQualityModal };
