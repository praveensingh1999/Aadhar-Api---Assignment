const express = require("express");
const app = express();
const userroute = require("./routes/user");
const db = require("./db");

app.set("db", db);
app.use(express.json());

app.use("/api", userroute);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
