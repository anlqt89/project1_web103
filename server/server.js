import express from "express";
import "dotenv/config";
import cors from "cors";
import path from "path";
import giftsRouter from "./routes/gifts.js";
const app = express();
app.use(cors());
app.use(express.static("../client/public"));
app.use("/src", express.static("../client/src"));
app.use("/gifts", giftsRouter);
app.get("/", (req, res) => {
  res
    .status(200)
    .send(
      '<h1 style="text-align: center; margin-top: 50px;">UnEarthed API</h1>',
    );
});

const PORT = process.env.PORT || 3001;

app.use((req, res) => {
  res.status(404).sendFile(path.resolve("../client/public/404.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
