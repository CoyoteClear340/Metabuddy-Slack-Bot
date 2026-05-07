# MetaBuddy: AI-Powered Slack Assistant for OpenMetadata

MetaBuddy helps data teams search metadata, inspect lineage, auto-fix quality issues, and tag sensitive data directly from Slack.

## Problem Statement

Data engineers waste 40% of their time finding and understanding data. MetaBuddy solves this by connecting Slack to OpenMetadata and MCP so teams can query metadata, inspect lineage, and trigger fixes with natural language.

## Solution

MetaBuddy uses Slack Slash Commands, MCP tools, and OpenMetadata APIs to provide:

- Natural language metadata search
- Lineage inspection
- Auto-fix suggestions for quality issues
- PII discovery and tagging
- Real-time webhook alerts from OpenMetadata
- Multi-agent orchestration for quality, lineage, and governance tasks

## Architecture

```mermaid
flowchart LR
  Slack -->|Slash commands / actions| Bot[MetaBuddy Bot]
  Bot -->|MCP + REST| MCP[OpenMetadata MCP Server]
  MCP -->|metadata access| OM[OpenMetadata]
  OM -->|webhooks| Bot
  Bot -->|alerts| Slack
```

## Features

- ✅ Natural language search for tables and quality issues
- ✅ Lineage visualization using Slack-friendly tree views
- ✅ Auto-fix suggestions with SQL/Python output
- ✅ PII detection and bulk tagging
- ✅ Webhook-driven proactive alerts
- ✅ Multi-agent routing for quality, lineage, governance
- ✅ Interactive modals for test creation and tagging
- ✅ Optional OpenAI query enhancement

## Setup

```bash
git clone https://github.com/CoyoteClear340/Metabuddy-Slack-Bot
cd metabuddy-slack-bot
cp .env.example .env
# Edit .env with your tokens
docker compose up -d
npm install
npm start
```

## Testing

```bash
npm test
```

## Demo Script

1. Start services: `docker compose up -d`
2. Deploy Slack app and install in workspace.
3. Run bot: `npm start`
4. Use `/metabuddy find all customer tables that failed quality checks yesterday`
5. Use `/metabuddy lineage customer_orders`
6. Use `/metabuddy auto-fix null_check on raw_customer_events`
7. Use `/metabuddy scan-pii`

## Technology Stack

- Node.js 18+
- Express.js
- @slack/bolt
- OpenMetadata MCP
- Axios
- Winston
- Jest
- Docker Compose

## Future Improvements

- Add graph rendering in a web UI
- Support Slack conversations with thread context
- Add OAuth provisioning for multiple workspaces
- Persist audit logs to external storage
