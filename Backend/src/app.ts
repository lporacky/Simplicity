import cors from "cors";
import express from "express";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { categoryRouter } from "./modules/categories/category.routes.js";
import { announcementRouter } from "./modules/announcements/announcement.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/categories", categoryRouter);
app.use("/api/announcements", announcementRouter);


app.use(errorMiddleware);