import type { NextFunction, Request, Response } from "express";

function isValidCategoryIds(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((id) => Number.isInteger(id) && id > 0)
  );
}

export function validateAnnouncementId(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    response.status(400).json({
      message: "Invalid announcement ID",
    });
    return;
  }

  next();
}

export function validateAnnouncementBody(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const body = request.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object") {
    response.status(400).json({
      message: "Request body is required",
    });
    return;
  }

  const { title, content, categoryIds } = body;

  if (typeof title !== "string" || title.trim() === "") {
    response.status(400).json({
      message: "Title is required",
    });
    return;
  }

  if (typeof content !== "string" || content.trim() === "") {
    response.status(400).json({
      message: "Content is required",
    });
    return;
  }

  if (!isValidCategoryIds(categoryIds)) {
    response.status(400).json({
      message:
        "At least one valid category ID is required",
    });
    return;
  }

  next();
}

export function validateAnnouncementPatch(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const body = request.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object") {
    response.status(400).json({
      message: "Request body is required",
    });
    return;
  }

  const { title, content, categoryIds } = body;

  if (
    title === undefined &&
    content === undefined &&
    categoryIds === undefined
  ) {
    response.status(400).json({
      message: "At least one field must be provided",
    });
    return;
  }

  if (
    title !== undefined &&
    (typeof title !== "string" || title.trim() === "")
  ) {
    response.status(400).json({
      message: "Title must be a non-empty string",
    });
    return;
  }

  if (
    content !== undefined &&
    (typeof content !== "string" || content.trim() === "")
  ) {
    response.status(400).json({
      message: "Content must be a non-empty string",
    });
    return;
  }

  if (
    categoryIds !== undefined &&
    !isValidCategoryIds(categoryIds)
  ) {
    response.status(400).json({
      message:
        "Category IDs must be a non-empty array of positive integers",
    });
    return;
  }

  next();
}