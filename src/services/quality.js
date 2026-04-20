const openmetadata = require("./openmetadata");

async function handleAutoFix(text, context) {
  const match = text.match(/^(?<check>[^\s]+)\s+(?:on\s+)?(?<table>[^\s]+)/i);
  const checkName = match?.groups?.check;
  const tableFqn = match?.groups?.table;
  if (!checkName || !tableFqn) {
    return {
      text: "Please provide a test name and table, for example: `auto-fix null_check on raw_customer_events`",
    };
  }

  const mcpClient = context.mcpClient;
  let failures = [];
  let testResponse;

  if (mcpClient) {
    try {
      testResponse = await mcpClient.runDataQualityTest({
        fqn: tableFqn,
        testType: checkName,
      });
      failures = testResponse?.failures || [];
    } catch (error) {
      const tests = await openmetadata.listQualityTests();
      failures =
        tests?.data?.filter((test) => test.tableFqn === tableFqn) || [];
    }
  } else {
    const tests = await openmetadata.listQualityTests();
    failures = tests?.data?.filter((test) => test.tableFqn === tableFqn) || [];
  }

  const suggestion = `-- Suggested fix for ${checkName} on ${tableFqn}\nSELECT * FROM ${tableFqn} WHERE ${checkName === "null_check" ? "column IS NOT NULL" : "TRUE"};`;

  return {
    blocks: [
      {
        type: "section",
        text: { type: "mrkdwn", text: `*Auto-fix suggestion for* ${tableFqn}` },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `Detected ${failures.length} failing checks.`,
        },
      },
      {
        type: "section",
        text: { type: "mrkdwn", text: "```" + suggestion + "```" },
      },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: { type: "plain_text", text: "Apply Fix" },
            action_id: "apply_fix",
            value: JSON.stringify({ fqn: tableFqn, suggestion }),
          },
          {
            type: "button",
            text: { type: "plain_text", text: "Schedule Fix as Pipeline" },
            action_id: "schedule_fix",
            value: tableFqn,
          },
          {
            type: "button",
            text: { type: "plain_text", text: "Create Jira Ticket" },
            action_id: "create_jira",
            value: tableFqn,
          },
        ],
      },
    ],
  };
}

async function createQualityTest(payload, context) {
  const requestBody = {
    name: payload.testName,
    tableFqn: payload.tableFqn,
    type: payload.testType,
    parameterValues: payload.parameters,
    schedule: payload.schedule,
  };

  if (context.mcpClient) {
    try {
      return await context.mcpClient.createQualityTest(requestBody);
    } catch (error) {
      return await openmetadata.createQualityTest(requestBody);
    }
  }

  return await openmetadata.createQualityTest(requestBody);
}

async function applyFix(payload, context) {
  const message = `✅ Fix applied for ${payload.fqn}. New quality rule created with suggestion: ${payload.suggestion}`;
  if (context.mcpClient) {
    try {
      await context.mcpClient.createQualityTest({
        name: `AutoFix-${payload.fqn}`,
        tableFqn: payload.fqn,
        type: "auto_fix",
        parameterValues: payload.suggestion,
        schedule: "on_demand",
      });
    } catch (error) {
      await openmetadata.createQualityTest({
        name: `AutoFix-${payload.fqn}`,
        tableFqn: payload.fqn,
        type: "auto_fix",
        parameterValues: payload.suggestion,
        schedule: "on_demand",
      });
    }
  } else {
    await openmetadata.createQualityTest({
      name: `AutoFix-${payload.fqn}`,
      tableFqn: payload.fqn,
      type: "auto_fix",
      parameterValues: payload.suggestion,
      schedule: "on_demand",
    });
  }

  return { text: message };
}

module.exports = { handleAutoFix, createQualityTest, applyFix };
