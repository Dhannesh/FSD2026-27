import express from "express";
import { products } from "./data.js";

const app = express();
app.get("/", (req, res) => {
  //content type automatically setup, you can see in network tab
  // res.json([{ name: "romesh" }, { name: "priya" }]);
  res.json(products);
});

app.listen(3000, () => console.log("prg3 is running..."));
