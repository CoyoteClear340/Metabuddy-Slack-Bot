const { routeIntent } = require("../mcp/orchestrator");
const { validateSlackCommand } = require("../utils/validators");
const searchService = require("../services/semantic");
const lineageService = require("../services/lineage");
const qualityService = require("../services/quality");
const governanceService = require("../services/governance");
const formatters = require("./formatters");

function parseCommand(text) {
  const normalized = text.trim().toLowerCase();
  if (normalized.startsWith("lineage")) {
    return { intent: "lineage", args: text.replace(/^lineage\s*/i, "").trim() };
  }
  if (normalized.startsWith("auto-fix") || normalized.startsWith("autofix")) {
    const payload = text.replace(/^auto-?fix\s*/i, "").trim();
    return { intent: "auto_fix", args: payload };
  }
  if (normalized.startsWith("scan-pii") || normalized.startsWith("scan pii")) {
    return { intent: "scan_pii", args: "" };
  }
  if (normalized === "help" || normalized === "commands") {
    return { intent: "help" };
  }
  return { intent: routeIntent(text), args: text };
}

function register(app, context) {
  app.command(
    "/metabuddy",
    async ({ command, ack, say, respond, client, body }) => {
      await ack();
      try {
        const text = validateSlackCommand(command.text);
        const { intent, args } = parseCommand(text);
        let response;

        switch (intent) {
          case "lineage":
            response = await lineageService.handleLineageQuery(args, context);
            break;
          case "quality":
          case "search":
            response = await searchService.handleSearchQuery(args, context);
            break;
          case "auto_fix":
            response = await qualityService.handleAutoFix(args, context);
            break;
          case "scan_pii":
          case "governance":
            response = await governanceService.handlePiiScan(args, context);
            break;
          case "help":
            response = formatters.helpBlocks();
            break;
          default:
            response = await searchService.handleSearchQuery(args, context);
        }

        if (response.blocks) {
          await respond(response);
        } else {
          await respond({ text: response.text || "No results returned." });
        }
      } catch (error) {
        const message =
          error.message ||
          "Something went wrong while processing your request.";
        await respond({ text: `:warning: ${message}` });
      }
    },
  );
}

module.exports = { register, parseCommand };
