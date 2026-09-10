// multiple middleware functions
// with authorize user only in /api/items
// http://localhost:3000/api/items?user=john

import express from "express";
import { authorize } from "./authorize.js";
import { logger } from "./logger.js";

const app = express();

app.get("/", (req, res) => {
  res.send("Home");
});

app.get("/about", (req, res) => {
  res.send("About");
});
app.get("/api/products", (req, res) => {
  res.send("Products");
});
app.get("/api/items", [logger, authorize], (req, res) => {
  console.log(req.user);
  res.send("Items");
});

app.listen(3000, () => console.log("prg7 running at 3000"));
