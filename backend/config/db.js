const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// 👇 THIS LINE IS THE FINAL FIX FOR AIVEN SSL
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

pool.connect()
  .then(() => console.log("✅ Database connected to Aiven"))
  .catch((err) => console.error("❌ Database connection error:", err));

module.exports = pool;
