const openmetadata = require("./openmetadata");
const config = require("../config");

function buildLineageTree(graph) {
  const lines = [];
  const visited = new Set();

  function walk(node, depth) {
    const indent = "  ".repeat(depth);
    lines.push(`${indent}- ${node.name || node.fqn}`);
    if (visited.has(node.id)) return;
    visited.add(node.id);
    (node.upstream || []).forEach((child) => walk(child, depth + 1));
  }

  if (graph && graph.nodes && graph.nodes.length) {
    graph.nodes.forEach((node) => {
      if (!node.upstream || node.upstream.length === 0) {
        walk(node, 0);
      }
    });
  }

  return lines;
}

async function handleLineageQuery(fqn, context) {
  const mcpClient = context.mcpClient;
  let lineage;
  if (mcpClient) {
    lineage = await mcpClient.getLineage(fqn);
  } else {
    const details = await openmetadata.fetchTableDetails(fqn);
    lineage = await openmetadata.fetchLineage(details.id);
  }

  const tree = buildLineageTree(lineage);
  const nodes = lineage.nodes || [];
  const openMetadataUrl = `${config.OPENMETADATA_HOST}${config.OPENMETADATA_API_PATH}/lineage/${encodeURIComponent(fqn)}`;

  return {
    blocks: require("../slack/formatters").lineageBlocks({
      tree,
      nodes,
      openMetadataUrl,
      fqn,
    }).blocks,
  };
}

async function generateMermaid(fqn, context) {
  const mcpClient = context.mcpClient;
  let lineage;
  if (mcpClient) {
    lineage = await mcpClient.getLineage(fqn);
  } else {
    const details = await openmetadata.fetchTableDetails(fqn);
    lineage = await openmetadata.fetchLineage(details.id);
  }
  const edges = (lineage.edges || []).map(
    (edge) => `${edge.from} --> ${edge.to}`,
  );
  return ["flowchart LR", ...edges].join("\n");
}

module.exports = { handleLineageQuery, generateMermaid };
