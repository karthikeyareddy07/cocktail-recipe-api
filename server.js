require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require(path.join(__dirname, "src", "config", "db"));
const authRoutes = require(path.join(__dirname, "src", "routes", "authRoutes"));
const cocktailRoutes = require(path.join(__dirname, "src", "routes", "cocktailRoutes"));

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/cocktails", cocktailRoutes);

app.get("/", (req, res) => {
  res.json({
    name: "Cocktail Recipe API",
    status: "running"
  });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Something went wrong"
  });
});

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Cocktail Recipe API running on http://localhost:${PORT}`);
  });
}

startServer();
