// predefined express middleware

import express from "express";
import morgan from "morgan";
const app = express();

app.use(express.static("./public")); //predefined middleware
app.use(morgan("tiny"));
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

app.listen(3000, () => console.log("prg9 running at 3000"));
