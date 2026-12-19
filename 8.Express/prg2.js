import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res) => {
  res.status(404).send("Resource Not found");
});

app.listen(3000, () => console.log("prg2 is running"));
