const openmetadata = require("./openmetadata");
const config = require("../config");

async function handlePiiScan(_, context) {
  const query = "columns containing personal identifiable information";
  const mcpClient = context.mcpClient;
  let results = [];

  if (mcpClient && config.SEMANTIC_SEARCH_ENABLED) {
    try {
      const response = await mcpClient.semanticSearch(query);
      results = response?.items || [];
      if (!results.length) {
        const fallback = await mcpClient.searchMetadata(query);
        results = fallback?.items || fallback?.results || [];
      }
    } catch (error) {
      const response = await openmetadata.search(query);
      results = response?.data || response?.results || [];
    }
  } else {
    const response = await openmetadata.search(query);
    results = response?.data || response?.results || [];
  }

  if (!results.length) {
    return {
      blocks: [
        {
          type: "section",
          text: { type: "mrkdwn", text: "*PII Scan Results*" },
        },
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "No PII candidates were detected with the current query.",
          },
        },
      ],
    };
  }

  const blocks = [
    { type: "section", text: { type: "mrkdwn", text: "*PII Scan Results*" } },
  ];

  const grouped = { High: [], Medium: [], Low: [] };
  results.forEach((item) => {
    const confidence = item.confidence || item.score || 0;
    if (confidence > 80) grouped.High.push(item);
    else if (confidence > 50) grouped.Medium.push(item);
    else grouped.Low.push(item);
  });

  Object.entries(grouped).forEach(([level, items]) => {
    if (!items.length) return;
    blocks.push({
      type: "section",
      text: { type: "mrkdwn", text: `*${level} confidence*` },
    });
    items.slice(0, 5).forEach((item) => {
      blocks.push({
        type: "section",
        text: {
          type: "mrkdwn",
          text: `• ${item.column || item.name || item.fqn} in ${item.table || item.tableFqn || item.fqn}`,
        },
      });
    });
  });

  blocks.push({
    type: "actions",
    elements: [
      {
        type: "button",
        text: { type: "plain_text", text: "Apply PII Tags" },
        action_id: "apply_pii_tags",
        value: JSON.stringify({
          count: results.length,
          items: results.slice(0, 10),
        }),
      },
    ],
  });

  return { blocks };
}

async function applyPiiTags(payload, context) {
  const mcpClient = context.mcpClient;
  if (mcpClient) {
    try {
      return await mcpClient.addTags({
        tags: payload.tags,
        entityType: "table",
        entities: payload.entities,
      });
    } catch (error) {
      const tableDetails = await openmetadata.fetchTableDetails(
        payload.tableFqn,
      );
      return await openmetadata.updateTableTags(tableDetails.id, payload.tags);
    }
  }
  const tableDetails = await openmetadata.fetchTableDetails(payload.tableFqn);
  return await openmetadata.updateTableTags(tableDetails.id, payload.tags);
}

module.exports = { handlePiiScan, applyPiiTags };
