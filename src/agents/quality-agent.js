const Agent = require("./base");
const qualityService = require("../services/quality");

class QualityAgent extends Agent {
  async handle(request) {
    return qualityService.handleAutoFix(request.text, {
      mcpClient: this.mcpClient,
      config: this.config,
    });
  }
}

module.exports = QualityAgent;
