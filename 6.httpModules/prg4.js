import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("<h1>Home Page</h1>");
  } else if (req.url === "/about") {
    res.end("<h1>About Page</h1>");
  } else {
    res.statusCode = 404;
    res.end(`<h1>OOPS!</h1>
      <p>Page not found</p>
      <a href="/">Home</a>
      `);
  }
});

server.listen(3000, () => {
  console.log("Server is running...");
});
