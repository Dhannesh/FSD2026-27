import { createReadStream } from "fs";
import http from "http";

const server = http.createServer((req, res) => {
  const stream = createReadStream("big.txt", {
    encoding: "utf8",
  });
  stream.pipe(res);

  stream.on("error", (err) => {
    res.statusCode = 500;
    res.end(err.message);
  });
});

server.listen(5000, () => {
  console.log("Server is running...");
});
