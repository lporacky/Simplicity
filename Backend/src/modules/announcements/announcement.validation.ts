import type {
  NextFunction,
  Request,
  Response,
} from "express";

function isValidCategoryIds(
  value: unknown,
): value is number[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (id) => Number.isInteger(id) && id > 0,
    )
  );
}

function isValidDate(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim() !== "" &&
    !Number.isNaN(Date.parse(value))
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
  const body =
    request.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object") {
    response.status(400).json({
      message: "Request body is required",
    });
    return;
  }

  const {
    title,
    content,
    publishedAt,
    categoryIds,
  } = body;

  if (
    typeof title !== "string" ||
    title.trim() === ""
  ) {
    response.status(400).json({
      message: "Title is required",
    });
    return;
  }

  if (
    typeof content !== "string" ||
    content.trim() === ""
  ) {
    response.status(400).json({
      message: "Content is required",
    });
    return;
  }

  if (!isValidDate(publishedAt)) {
    response.status(400).json({
      message: "A valid publication date is required",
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
  const body =
    request.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object") {
    response.status(400).json({
      message: "Request body is required",
    });
    return;
  }

  const {
    title,
    content,
    publishedAt,
    categoryIds,
  } = body;

  if (
    title === undefined &&
    content === undefined &&
    publishedAt === undefined &&
    categoryIds === undefined
  ) {
    response.status(400).json({
      message: "At least one field must be provided",
    });
    return;
  }

  if (
    title !== undefined &&
    (typeof title !== "string" ||
      title.trim() === "")
  ) {
    response.status(400).json({
      message: "Title must be a non-empty string",
    });
    return;
  }

  if (
    content !== undefined &&
    (typeof content !== "string" ||
      content.trim() === "")
  ) {
    response.status(400).json({
      message: "Content must be a non-empty string",
    });
    return;
  }

  if (
    publishedAt !== undefined &&
    !isValidDate(publishedAt)
  ) {
    response.status(400).json({
      message: "Publication date must be a valid date",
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

export function validateAnnouncementFilters(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const { search, categoryIds } = request.query;

  if (
    search !== undefined &&
    (typeof search !== "string" ||
      search.trim() === "")
  ) {
    response.status(400).json({
      message: "Search must be a non-empty string",
    });
    return;
  }

  if (categoryIds !== undefined) {
    if (typeof categoryIds !== "string") {
      response.status(400).json({
        message:
          "Category IDs must be comma-separated integers",
      });
      return;
    }

    const ids = categoryIds.split(",").map(Number);

    if (
      ids.length === 0 ||
      ids.some(
        (id) => !Number.isInteger(id) || id <= 0,
      )
    ) {
      response.status(400).json({
        message:
          "Category IDs must be positive integers",
      });
      return;
    }
  }

  next();
}