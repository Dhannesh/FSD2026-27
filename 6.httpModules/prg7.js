import http from "http";

const server = http.createServer();
server.on("request", (req, res) => {
  res.end("welcome");
});

server.listen(3000, () => {
  console.log("Server is running...");
});
