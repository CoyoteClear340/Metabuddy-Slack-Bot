const formatters = require("../../src/slack/formatters");

describe("Slack formatters", () => {
  it("builds a table search block", () => {
    const blocks = formatters.tableSearchBlocks([
      {
        name: "orders",
        link: "http://example",
        owner: "team",
        qualityScore: 95,
        description: "desc",
        fqn: "orders",
      },
    ]).blocks;
    expect(blocks.length).toBeGreaterThan(2);
    expect(blocks[0].text.text).toContain("MetaBuddy search results");
  });

  it("returns help blocks", () => {
    const help = formatters.helpBlocks();
    expect(help.blocks[0].type).toBe("section");
    expect(help.blocks[0].text.text).toContain("MetaBuddy Help");
  });
});
