import http from "http";
import EventEmitter from "events";

const myEmitter = new EventEmitter();
myEmitter.on("response", () => {
  console.log(`data received`);
});

myEmitter.on("response", () => {
  console.log(`Some other logic here`);
});

myEmitter.on("response", (name, id) => {
  console.log(`data received ${name} with id:${id}`);
});
myEmitter.emit("response", "Harry", 35);

// const server = http.createServer((req, res) => {
//   res.writeHead(200, {
//     "Content-Type": "application/json",
//   });
//   res.end(
//     JSON.stringify({
//       id: 1,
//       name: "Laptop",
//     }),
//   );
// });

// server.listen(3000, () => {
//   console.log("Server is running...");
// });
