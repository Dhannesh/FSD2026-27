import http from "http";
import { createReadStream } from "fs";
const server = http.createServer(async (req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, {
      "content-type": "text/html",
    });
    const stream = createReadStream("./pages/home.html", {
      encoding: "utf-8",
    });
    stream.pipe(res);
  } else if (req.url === "/users" && req.method === "GET") {
    const users = [
      { id: 1, name: "John" },
      { id: 2, name: "Alice" },
    ];

    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify(users));
  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
    });

    res.end("About Page");
  } else if (req.url === "/users" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const user = JSON.parse(body);

      res.writeHead(201, {
        "Content-Type": "application/json",
      });

      res.end(
        JSON.stringify({
          message: "User Created",
          user,
        }),
      );
    });
  } else if (req.url === "/users/1" && req.method === "PUT") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "User Updated",
      }),
    );
  } else if (req.url === "/users/1" && req.method === "DELETE") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "User Deleted",
      }),
    );
  } else {
    res.writeHead(404, {
      "Content-Type": "text/plain",
    });

    res.end("Not Found");
  }
});

server.listen(3000, () => console.log("Server is running at 3000..."));
