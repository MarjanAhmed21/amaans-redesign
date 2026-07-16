const express = require("express");
const router = express.Router();

const pool = require("../db");

// GET all products
router.get("/", async (req, res) => {
  const { category, type } = req.query;

  try {
    let query = "SELECT * FROM products WHERE 1=1";
    const params = [];
    let i = 1;

    if (category) {
      query += ` AND LOWER(category) = LOWER($${i++})`;
      params.push(category);
    }

   if (type) {

  const types = type.split(",");

  query += " AND (";

  types.forEach((t, index) => {

    query += `LOWER(name) LIKE LOWER($${i++})`;

    if (index < types.length - 1) {
      query += " OR ";
    }

    params.push(`%${t}%`);

  });

  query += ")";

}

    query += " ORDER BY id DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ADD product
router.post("/", async (req, res) => {
  const { name, price, description, image_url, category } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO products (name, price, description, image_url, category)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, price, description, image_url, category]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM products WHERE id = $1", [
      req.params.id,
    ]);

    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;