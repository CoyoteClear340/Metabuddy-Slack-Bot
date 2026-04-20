const { QUALITY_STATUS, ACTION_IDS } = require("../config/constants");

function qualityBadge(score) {
  if (score >= 90)
    return `${QUALITY_STATUS.PASS.emoji} ${QUALITY_STATUS.PASS.label}`;
  if (score >= 70)
    return `${QUALITY_STATUS.WARNING.emoji} ${QUALITY_STATUS.WARNING.label}`;
  return `${QUALITY_STATUS.FAIL.emoji} ${QUALITY_STATUS.FAIL.label}`;
}

function tableSearchBlocks(results = []) {
  const blocks = [
    {
      type: "section",
      text: { type: "mrkdwn", text: "*MetaBuddy search results*" },
    },
  ];

  if (!results.length) {
    blocks.push({
      type: "section",
      text: { type: "mrkdwn", text: "No metadata results found." },
    });
    return { blocks };
  }

  results.forEach((item) => {
    blocks.push({
      type: "section",
      text: {
        type: "mrkdwn",
        text: `*<${item.link}|${item.name}>*\nOwner: ${item.owner || "Unknown"}\nQuality: ${qualityBadge(item.qualityScore)}\n${item.description || ""}`,
      },
    });
    blocks.push({
      type: "actions",
      elements: [
        {
          type: "button",
          text: { type: "plain_text", text: "View Details" },
          action_id: ACTION_IDS.VIEW_DETAILS,
          value: item.fqn,
        },
        {
          type: "button",
          text: { type: "plain_text", text: "Export to CSV" },
          action_id: ACTION_IDS.EXPORT_CSV,
          value: item.fqn,
        },
      ],
    });
    blocks.push({ type: "divider" });
  });

  return { blocks };
}

function lineageBlocks(lineage) {
  const tree = lineage.nodes
    .map((node) => `• *${node.displayName}* (${node.type})`)
    .join("\n");
  return {
    blocks: [
      { type: "section", text: { type: "mrkdwn", text: "*Lineage summary*" } },
      {
        type: "section",
        text: { type: "mrkdwn", text: "```" + lineage.tree.join("\n") + "```" },
      },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: {
              type: "plain_text",
              text: "View Full Lineage in OpenMetadata",
            },
            url: lineage.openMetadataUrl,
            action_id: ACTION_IDS.VIEW_LINEAGE,
          },
          {
            type: "button",
            text: { type: "plain_text", text: "Export Lineage as Mermaid" },
            action_id: ACTION_IDS.EXPORT_MERMAID,
            value: JSON.stringify({ fqn: lineage.fqn }),
          },
        ],
      },
    ],
  };
}

function helpBlocks() {
  return {
    blocks: [
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: "*MetaBuddy Help*\nUse `/metabuddy` followed by one of the following:",
        },
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: "• `find all customer tables that failed quality checks yesterday`\n• `lineage customer_orders`\n• `auto-fix null_check on raw_customer_events`\n• `scan-pii`\n• `what tables might be breaking privacy rules?`",
        },
      },
    ],
  };
}

module.exports = {
  tableSearchBlocks,
  lineageBlocks,
  qualityBadge,
  helpBlocks,
};
