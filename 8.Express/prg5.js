// Middleware
// app.use
// req -> middleware -> res

import express from "express";

const logger = (req, res, next) => {
  const { method, url } = req;
  const time = new Date().toLocaleDateString();
  console.log(method, url, time);
  //   res.send("Hello");
  next(); //must call the next or res.send
};
const app = express();

app.get("/", (req, res) => {
  const { method, url } = req;
  const time = new Date().toLocaleDateString();
  console.log(method, url, time);

  res.send("Home");
});

app.get("/about", logger, (req, res) => {
  res.send("About");
});

app.listen(3000, () => console.log("prg5 is running..."));
