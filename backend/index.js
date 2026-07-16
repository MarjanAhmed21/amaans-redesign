const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "amaans_website",
  password: "admin123",
  port: 5432,
});

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Get all products
app.get("/products", async (req, res) => {
  const result = await pool.query("SELECT * FROM products ORDER BY id DESC");
  res.json(result.rows);
});


// Get selected product
app.get("/products/:id", async (req, res) => {

  const result = await pool.query(
    "SELECT * FROM products WHERE id = $1",
    [req.params.id]
  );

  if (result.rows.length === 0) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(result.rows[0]);

});

// Add product
app.post("/products", async (req, res) => {
  const { name, price, description, image_url, category } = req.body;

  const result = await pool.query(
    `INSERT INTO products (name, price, description, image_url, category)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [name, price, description, image_url, category]
  );

  res.json(result.rows[0]);
});

// Update product
app.put("/products/:id", async (req, res) => {

  const { id } = req.params;

  const { name, price, description,image_url, category} = req.body;

  const result = await pool.query(

    `UPDATE products
     SET
       name = $1,
       price = $2,
       description = $3,
       image_url = $4,
       category = $5
     WHERE id = $6
     RETURNING *`,

    [name, price, description, image_url, category, id]
  );

  res.json(result.rows[0]);

});

// Delete product
app.delete("/products/:id", async (req, res) => {
  await pool.query("DELETE FROM products WHERE id = $1", [req.params.id]);
  res.json({ message: "Deleted" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});