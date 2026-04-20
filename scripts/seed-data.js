const axios = require("axios");
require("dotenv").config();

const baseUrl = `${process.env.OPENMETADATA_HOST}${process.env.OPENMETADATA_API_PATH}`;
const auth = {
  headers: { Authorization: `Bearer ${process.env.OPENMETADATA_JWT_TOKEN}` },
};

async function run() {
  try {
    console.log("Seeding sample metadata...");
    const sampleTable = {
      name: "customer_orders",
      description: "Sample table for customer orders",
      columns: [
        { name: "order_id", dataType: "INT" },
        { name: "customer_email", dataType: "VARCHAR" },
      ],
    };
    await axios.post(`${baseUrl}/tables`, sampleTable, auth);
    console.log("Sample metadata seeded.");
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exit(1);
  }
}

run();
