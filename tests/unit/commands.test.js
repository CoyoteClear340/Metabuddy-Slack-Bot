const { parseCommand } = require("../../src/slack/commands");

describe("Command parser", () => {
  it("parses lineage command", () => {
    const result = parseCommand("lineage customer_orders");
    expect(result.intent).toBe("lineage");
    expect(result.args).toBe("customer_orders");
  });

  it("parses auto-fix command", () => {
    const result = parseCommand("auto-fix null_check on raw_customer_events");
    expect(result.intent).toBe("auto_fix");
    expect(result.args).toBe("null_check on raw_customer_events");
  });

  it("parses scan-pii command", () => {
    const result = parseCommand("scan-pii");
    expect(result.intent).toBe("scan_pii");
  });
});
