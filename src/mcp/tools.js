function searchMetadata(query) {
  return {
    name: "search_metadata",
    input: { query },
  };
}

function semanticSearch(query) {
  return {
    name: "semantic_search",
    input: { query },
  };
}

function getLineage(fqn) {
  return {
    name: "get_lineage",
    input: { fqn },
  };
}

function getEntityDetails(fqn) {
  return {
    name: "get_entity_details",
    input: { fqn },
  };
}

function runDataQualityTest(testRun) {
  return {
    name: "run_data_quality_test",
    input: testRun,
  };
}

function createGlossaryTerm(term) {
  return {
    name: "create_glossary_term",
    input: term,
  };
}
function createQualityTest(testCase) {
  return {
    name: "create_quality_test",
    input: testCase,
  };
}
function addTags(tagging) {
  return {
    name: "add_tags",
    input: tagging,
  };
}

module.exports = {
  searchMetadata,
  semanticSearch,
  getLineage,
  getEntityDetails,
  runDataQualityTest,
  createGlossaryTerm,
  addTags,
};
