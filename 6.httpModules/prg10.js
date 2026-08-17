import { readFile } from "fs/promises";
import http from "http";

const server = http.createServer(async (req, res) => {
  const text = await readFile("big.txt", "utf8");
  res.end(text);
});

server.listen(5000, () => {
  console.log("Server is running...");
});
