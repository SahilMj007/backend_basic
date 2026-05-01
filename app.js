require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT;

app.get("/", (req, res, next) => {
  res.send("Hello");
});

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});
