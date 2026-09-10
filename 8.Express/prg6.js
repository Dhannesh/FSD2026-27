//move middleware to other file

import { logger } from "./logger.js";

import express from "express";

const app = express();

// app.use(logger); //bydefault middleware added to all request below this statement
app.use("/api", logger); // middleware added to all requests starts with /api
app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/about", (req, res) => {
  res.send("About");
});
app.get("/api/products", (req, res) => {
  res.send("Products");
});
app.get("/api/items", (req, res) => {
  res.send("Items");
});
app.listen(3000, () => console.log("prg6 running at 3000"));
