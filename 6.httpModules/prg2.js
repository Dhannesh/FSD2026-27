import http from "http";

const server = http.createServer((req, res) => {
  res.write("Welcome to Node.js");
  console.log("Request url:");
  console.log(req.url);
  console.log("Request method:");
  console.log(req.method);
  console.log("reqeust headers are:");
  console.log(req.headers);
  console.log("reqeust socket are:");
  console.log(req.socket);

  res.end();
});

server.listen(3000, () => {
  console.log("Server is running...");
});
