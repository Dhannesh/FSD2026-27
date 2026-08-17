import { createReadStream } from "fs";

// const stream = createReadStream("big.txt");
const stream = createReadStream("big.txt", "utf-8");
stream.on("data", (result) => {
  console.log(result);
});
