const express = require("express");
const cors = require("cors");

const associateRoutes = require("./routes/associates");
const busyRoutes = require("./routes/busy");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/associates", associateRoutes);
app.use("/api/busy", busyRoutes);

app.get("/", (req, res) => {
  res.send("Scheduler backend running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});

