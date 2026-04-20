class Agent {
  constructor({ config, mcpClient, logger }) {
    this.config = config;
    this.mcpClient = mcpClient;
    this.logger = logger;
  }

  handle(request) {
    throw new Error("Agent.handle must be implemented by subclasses");
  }
}

module.exports = Agent;
