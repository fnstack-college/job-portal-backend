const express = require("express"); 
const ConnectDB = require("./config/db"); 
const jobRoutes = require("./Routes/jobs")
const cors = require("cors");


// Creating Express App
const app = express();

// Database Connection
ConnectDB();
 
// ✅ Basic route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
}); 

// middleware
app.use(cors());
app.use(express.json()); 
app.use("/api/jobs", jobRoutes);

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
