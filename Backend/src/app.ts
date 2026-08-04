import cors from "cors";
import express from "express";

import { categoryRouter } from "./modules/categories/category.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/categories", categoryRouter);

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
  });
});