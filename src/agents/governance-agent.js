const Agent = require("./base");
const governanceService = require("../services/governance");

class GovernanceAgent extends Agent {
  async handle(request) {
    return governanceService.handlePiiScan(request.args, {
      mcpClient: this.mcpClient,
      config: this.config,
    });
  }
}

module.exports = GovernanceAgent;
