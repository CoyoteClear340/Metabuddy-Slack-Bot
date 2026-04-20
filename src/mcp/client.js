const { ModelContextProtocolClient } = require("@modelcontextprotocol/sdk");
const axios = require("axios");
const config = require("../config");
const { retry } = require("../utils/retry");
const tools = require("./tools");
const logger = require("../utils/logger");

async function createMcpClient() {
  if (!config.MCP_ENABLED) {
    logger.warn("MCP is disabled in configuration.");
    return null;
  }

  const client = new ModelContextProtocolClient({
    url: config.MCP_SERVER_URL,
    timeout: config.MCP_TIMEOUT,
  });

  await retry(async () => {
    const health = await client.health();
    if (!health || health.status !== "healthy") {
      throw new Error("MCP health check failed");
    }
  }, config.MCP_RETRY_ATTEMPTS);

  logger.info("Connected to MCP");

  return {
    searchMetadata: async (query) =>
      client.callTool(tools.searchMetadata(query)),
    semanticSearch: async (query) =>
      client.callTool(tools.semanticSearch(query)),
    getLineage: async (fqn) => client.callTool(tools.getLineage(fqn)),
    getEntityDetails: async (fqn) =>
      client.callTool(tools.getEntityDetails(fqn)),
    runDataQualityTest: async (testRun) =>
      client.callTool(tools.runDataQualityTest(testRun)),
    createQualityTest: async (testCase) =>
      client.callTool(tools.createQualityTest(testCase)),
    createGlossaryTerm: async (term) =>
      client.callTool(tools.createGlossaryTerm(term)),
    addTags: async (tagging) => client.callTool(tools.addTags(tagging)),
  };
}

module.exports = { createMcpClient };
