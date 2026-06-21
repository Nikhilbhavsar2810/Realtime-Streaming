import express from "express";
import cors from "cors";

const app = express();

app.use(cors);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "streaming is live",
  });
});

export default app;
