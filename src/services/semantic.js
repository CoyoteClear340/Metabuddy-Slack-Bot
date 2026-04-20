const axios = require("axios");
const openmetadata = require("./openmetadata");
const config = require("../config");

async function enhanceQuery(text) {
  if (!config.ENABLE_AI_ENHANCEMENTS || !config.OPENAI_API_KEY) {
    return text;
  }

  const prompt = `Rewrite the following metadata search query into a structured query and extract the most important entities:\n${text}`;
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
    },
    { headers: { Authorization: `Bearer ${config.OPENAI_API_KEY}` } },
  );

  const result = response.data.choices?.[0]?.message?.content;
  return result || text;
}

async function handleSearchQuery(text, context) {
  const query = await enhanceQuery(text);
  const { mcpClient } = context;
  let searchResults = [];

  if (mcpClient) {
    try {
      const result = await mcpClient.semanticSearch(query);
      searchResults = result?.items || [];
      if (!searchResults.length) {
        const fallback = await mcpClient.searchMetadata(query);
        searchResults = fallback?.items || fallback?.results || [];
      }
    } catch (error) {
      const fallback = await openmetadata.search(query);
      searchResults = fallback?.data || fallback?.results || [];
    }
  } else {
    const result = await openmetadata.search(query);
    searchResults = result?.data || result?.results || [];
  }

  const formatted = searchResults.map((item) => ({
    name: item.fqn || item.name || item.displayName || "Unknown",
    link:
      item.url ||
      item.link ||
      `${config.OPENMETADATA_HOST}${config.OPENMETADATA_API_PATH}/tables/${item.id}`,
    owner: item.owner?.displayName || item.owner || "Unknown",
    qualityScore: item.qualityScore || 0,
    description: item.description || item.entityDescription || "",
    fqn: item.fqn || item.name,
  }));

  return {
    blocks: require("../slack/formatters").tableSearchBlocks(formatted).blocks,
  };
}

module.exports = { handleSearchQuery, enhanceQuery };
