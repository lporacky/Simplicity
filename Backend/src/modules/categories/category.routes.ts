import { Router } from "express";
import { prisma } from "../../config/prisma.js";

export const categoryRouter = Router();

categoryRouter.get("/", async (_request, response, next) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    });

    response.json(categories);
  } catch (error) {
    next(error);
  }
});