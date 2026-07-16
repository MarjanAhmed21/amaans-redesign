const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "amaans_website",
  password: "admin123",
  port: 5432,
});

module.exports = pool;