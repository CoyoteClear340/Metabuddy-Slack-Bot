const fs = require("fs");
const path = require("path");

const envExample = path.resolve(__dirname, "..", ".env.example");
const envFile = path.resolve(__dirname, "..", ".env");

if (!fs.existsSync(envFile)) {
  fs.copyFileSync(envExample, envFile);
  console.log(".env file created from .env.example");
} else {
  console.log(".env already exists, skipping creation.");
}
