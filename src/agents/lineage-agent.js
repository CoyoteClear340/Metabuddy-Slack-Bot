const Agent = require("./base");
const lineageService = require("../services/lineage");

class LineageAgent extends Agent {
  async handle(request) {
    return lineageService.handleLineageQuery(request.args, {
      mcpClient: this.mcpClient,
      config: this.config,
    });
  }
}

module.exports = LineageAgent;
