const { INTENT_KEYWORDS } = require("../config/constants");

function routeIntent(text) {
  const normalized = text.toLowerCase();
  if (INTENT_KEYWORDS.QUALITY.some((keyword) => normalized.includes(keyword))) {
    return "quality";
  }
  if (INTENT_KEYWORDS.LINEAGE.some((keyword) => normalized.includes(keyword))) {
    return "lineage";
  }
  if (
    INTENT_KEYWORDS.GOVERNANCE.some((keyword) => normalized.includes(keyword))
  ) {
    return "governance";
  }
  if (normalized.includes("lineage")) return "lineage";
  return "search";
}

module.exports = { routeIntent };
