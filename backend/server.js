const express = require("express");
const cors = require("cors");

const app = express();
const projectRoutes = require("./routes/projects");

app.use(cors());
app.use(express.json());

app.use("/projects", projectRoutes);

// 🔥 IMPORTANT: force IPv4 binding
const PORT = 5000;
const HOST = "127.0.0.1";

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
