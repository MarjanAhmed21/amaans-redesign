const express = require("express");
const cors = require("cors");

const app = express();

const productsRoutes = require("./routes/products");


app.use(cors());
app.use(express.json());

// Temporary test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


app.use("/products", productsRoutes);

module.exports = app;