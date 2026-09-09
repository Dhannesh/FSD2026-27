import express from "express";

const app = express();

const port = 3000;

app.get("/", (req, res) => {
  //   res.send("Home page");
  res.send("<h1>Home page</h1>");
});
app.get("/about", (req, res) => {
  res.send("About page");
});

app.use((req, res) => {
  res.status(404).send("<h1>page not found</h1>");
});

// app.get()
// app.post()
// app.put()
// app.delete()
// app.all() -> for not found, used in express4
// app.use() -> for middleware
// app.listen
app.listen(port, () => console.log("server is running at", port));
