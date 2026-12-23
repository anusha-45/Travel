const express = require("express");


const app = express();
const travelRoutes = require("./routes/travelRoutes");
app.use(express.json())
app.use("/travel", travelRoutes);

app.listen(3000, () => {
  console.log("server is running on port 3000");
});