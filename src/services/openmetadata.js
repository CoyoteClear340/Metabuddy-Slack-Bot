const axios = require("axios");
const config = require("../config");

const client = axios.create({
  baseURL: `${config.OPENMETADATA_HOST}${config.OPENMETADATA_API_PATH}`,
  headers: {
    Authorization: `Bearer ${config.OPENMETADATA_JWT_TOKEN}`,
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

async function fetchTableDetails(fqn) {
  const response = await client.get(`/tables/name/${encodeURIComponent(fqn)}`);
  return response.data;
}

async function fetchLineage(tableId) {
  const response = await client.get(`/tables/${tableId}/lineage`);
  return response.data;
}

async function search(query) {
  const response = await client.get(`/search/query`, { params: { q: query } });
  const data = response.data;
  if (Array.isArray(data)) {
    return { data };
  }
  if (data.hits) {
    return { data: data.hits };
  }
  if (data.searchResults) {
    return { data: data.searchResults };
  }
  return { data: data.data || data };
}

async function listQualityTests() {
  const response = await client.get("/dataQuality/testCases");
  return response.data;
}

async function createQualityTest(payload) {
  const response = await client.post("/dataQuality/testCases", payload);
  return response.data;
}

async function updateTableTags(tableId, tags) {
  const response = await client.put(`/tables/${tableId}`, { tags });
  return response.data;
}

async function listTags() {
  const response = await client.get("/classifications/tags");
  return response.data;
}

module.exports = {
  fetchTableDetails,
  fetchLineage,
  search,
  listQualityTests,
  createQualityTest,
  updateTableTags,
  listTags,
};
