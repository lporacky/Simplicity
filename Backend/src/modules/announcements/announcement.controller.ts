import type { NextFunction, Request, Response } from "express";
import * as announcementService from "./announcement.service.js";
import type {
  CreateAnnouncementInput,
  PatchAnnouncementInput,
  UpdateAnnouncementInput,
} from "./announcement.types.js";

export async function getAnnouncements(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const search =
      typeof request.query.search === "string"
        ? request.query.search.trim()
        : undefined;

    const categoryIds =
      typeof request.query.categoryIds === "string"
        ? [...new Set(
            request.query.categoryIds.split(",").map(Number),
          )]
        : undefined;

    const announcements =
      await announcementService.getAnnouncements({
        search,
        categoryIds,
      });

    response.json(announcements);
  } catch (error) {
    next(error);
  }
}

export async function getAnnouncementById(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const announcement =
      await announcementService.getAnnouncementById(
        Number(request.params.id),
      );

    response.json(announcement);
  } catch (error) {
    next(error);
  }
}

export async function createAnnouncement(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const input = request.body as CreateAnnouncementInput;
    const announcement =
      await announcementService.createAnnouncement(input);

    response.status(201).json(announcement);
  } catch (error) {
    next(error);
  }
}

export async function updateAnnouncement(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const input = request.body as UpdateAnnouncementInput;

    const announcement =
      await announcementService.updateAnnouncement(
        Number(request.params.id),
        input,
      );

    response.json(announcement);
  } catch (error) {
    next(error);
  }
}

export async function patchAnnouncement(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const input = request.body as PatchAnnouncementInput;

    const announcement =
      await announcementService.patchAnnouncement(
        Number(request.params.id),
        input,
      );

    response.json(announcement);
  } catch (error) {
    next(error);
  }
}

export async function deleteAnnouncement(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    await announcementService.deleteAnnouncement(
      Number(request.params.id),
    );

    response.status(204).send();
  } catch (error) {
    next(error);
  }
}