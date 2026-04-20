module.exports = {
  COMMAND_NAME: "/metabuddy",
  ACTION_IDS: {
    VIEW_DETAILS: "view_details",
    EXPORT_CSV: "export_csv",
    VIEW_LINEAGE: "view_lineage",
    EXPORT_MERMAID: "export_mermaid",
    APPLY_FIX: "apply_fix",
    SCHEDULE_FIX: "schedule_fix",
    CREATE_JIRA: "create_jira",
    APPLY_PII_TAGS: "apply_pii_tags",
    SHOW_MORE: "show_more",
  },
  QUALITY_STATUS: {
    PASS: { emoji: "🟢", label: "Pass" },
    WARNING: { emoji: "🟡", label: "Warning" },
    FAIL: { emoji: "🔴", label: "Fail" },
  },
  INTENT_KEYWORDS: {
    QUALITY: ["quality", "test", "freshness", "null", "duplicate", "outlier"],
    LINEAGE: ["lineage", "depends", "upstream", "downstream", "impact"],
    GOVERNANCE: ["tag", "pii", "classify", "glossary", "owner", "sensitive"],
  },
};
