import cors from "cors";
import express from "express";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { categoryRouter } from "./modules/categories/category.routes.js";
import { announcementRouter } from "./modules/announcements/announcement.routes.js";
import swaggerUi from "swagger-ui-express";
import { openApiDocument } from "./docs/openapi.js";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/categories", categoryRouter);
app.use("/api/announcements", announcementRouter);

app.get("/api-docs.json", (_request, response) => {
  response.json(openApiDocument);
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openApiDocument),
);

app.use(notFoundMiddleware);
app.use(errorMiddleware);