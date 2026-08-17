import { writeFile } from "fs/promises";

for (let i = 0; i < 100000; i++) {
  await writeFile("big.txt", `Hello wordl ${i}\n`, { flag: "a" });
}
