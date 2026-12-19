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

//Query string
// hacker news algolia api
// query string should be before all dynamic url
// http://localhost:3000/api/v1/products/query?search=m&limit=5
app.get("/api/v1/products/query", (req, res) => {
  console.log(req.query);
  const { search, limit } = req.query;
  let sortedProduct = [...products];
  if (search)
    sortedProduct = sortedProduct.filter((product) =>
      product.name.toLowerCase().startsWith(search),
    );

  if (limit) sortedProduct = sortedProduct.slice(0, Number(limit));
  if (sortedProduct.length < 1) {
    res
      .status(200)
      .json({ success: true, data: [], msg: "No product matched your search" });
  } else res.status(200).send(sortedProduct);
});

app.get("/api/v1/products/:pid", (req, res) => {
  const { pid } = req.params;

  const product = products.find((product) => product.id === Number(pid));
  if (!product)
    res.status(404).send({ msg: `Product not exists with id ${pid}` });
  res.status(200).send(product);
});

app.get("/api/v1/products/:pid/review/:revid", (req, res) => {
  const { pid, revid } = req.params;
  console.log(pid, revid);
  res.send({ pid, revid });
});

app.use((req, res) => {
  res.status(404).send("<h1>Page Not Found</h1>");
});

app.listen(3000, () => {
  console.log("Prg4 is running");
});
