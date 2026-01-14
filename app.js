require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());

app.use("/api/deliveries", require("./routes/delivery.routes"));

module.exports = app;
