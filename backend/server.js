const express = require("express");
const cors = require("cors");
const app = express();
const projectRoutes = require("./routes/projects");

app.use(cors());
app.use(express.json());

app.use("/projects", projectRoutes);

// Deployment Requirements: Use ENV var, default to 5000, bind to 0.0.0.0
const PORT = process.env.PORT || 5000;
// 0.0.0.0 allows external access (e.g. from other devices on network)
const HOST = "0.0.0.0";

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
