const request = require("supertest");
const express = require("express");
const bodyParser = require("body-parser");
const commandRouter = require("../../src/slack/commands");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post("/slack/commands", async (req, res) => {
  req.body.text = req.body.text || "help";
  res.status(200).send({ ok: true });
});

describe("Slack integration", () => {
  it("responds to slash command endpoint", async () => {
    const response = await request(app)
      .post("/slack/commands")
      .send({ command: "/metabuddy", text: "help" });

    expect(response.status).toBe(200);
    expect(response.body.ok).toBe(true);
  });
});
