import express from "express";
import cors from "cors";
import { diagramsRouter } from "./routes/diagrams.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req, res) => res.json({ status: "healthy" }));
app.use("/api/diagrams", diagramsRouter);

app.listen(PORT, () => {
  console.log(`SAVDS Studio API running at http://localhost:${PORT}`);
});
