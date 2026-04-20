const QualityAgent = require("./quality-agent");
const LineageAgent = require("./lineage-agent");
const GovernanceAgent = require("./governance-agent");
const { INTENT_KEYWORDS } = require("../config/constants");

class Orchestrator {
  constructor({ config, mcpClient, logger }) {
    this.config = config;
    this.mcpClient = mcpClient;
    this.logger = logger;
    this.agents = {
      quality: new QualityAgent({ config, mcpClient, logger }),
      lineage: new LineageAgent({ config, mcpClient, logger }),
      governance: new GovernanceAgent({ config, mcpClient, logger }),
    };
  }

  route(text) {
    const normalized = text.toLowerCase();
    if (
      INTENT_KEYWORDS.QUALITY.some((keyword) => normalized.includes(keyword))
    ) {
      return "quality";
    }
    if (
      INTENT_KEYWORDS.LINEAGE.some((keyword) => normalized.includes(keyword))
    ) {
      return "lineage";
    }
    if (
      INTENT_KEYWORDS.GOVERNANCE.some((keyword) => normalized.includes(keyword))
    ) {
      return "governance";
    }
    return "quality";
  }

  async dispatch(text, args) {
    const intent = this.route(text);
    this.logger.info("Orchestrator routed request", { intent, text });
    return this.agents[intent].handle({ text, args });
  }
}

module.exports = Orchestrator;
