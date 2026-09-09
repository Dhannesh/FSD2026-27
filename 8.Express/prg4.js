import express from "express";
import { products } from "./data.js";
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>Home</h1>
    <a href='/api/v1/products'>Products</a>
    `);
});

app.get("/api/v1/products", (req, res) => {
  //remove desc from each product
  const newProducts = products.map(({ desc, ...rest }) => rest);
  res.send(newProducts);
});

// app.get("/api/v1/products/1", (req, res) => {
//   const product = products.find((product) => product.id === 1);
//   res.status(200).send(product);
// });

app.get("/api/v1/products/:pid", (req, res) => {
  const { pid } = req.params;

  const product = products.find((product) => product.id === Number(pid));
  if (!product)
    res.status(404).send({ msg: `Product not exists with id ${pid}` });
  res.status(200).send(product);
});

app.use((req, res) => {
  res.status(404).send("<h1>Page Not Found</h1>");
});

app.listen(3000, () => {
  console.log("Prg4 is running");
});
