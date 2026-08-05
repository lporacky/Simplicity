import { Router } from "express";

import * as announcementController from "./announcement.controller.js";
import {
  validateAnnouncementBody,
  validateAnnouncementId,
  validateAnnouncementPatch,
  validateAnnouncementFilters,
} from "./announcement.validation.js";

export const announcementRouter = Router();

announcementRouter.get(
  "/",
  validateAnnouncementFilters,
  announcementController.getAnnouncements,
);

announcementRouter.get(
  "/:id",
  validateAnnouncementId,
  announcementController.getAnnouncementById,
);

announcementRouter.post(
  "/",
  validateAnnouncementBody,
  announcementController.createAnnouncement,
);

announcementRouter.put(
  "/:id",
  validateAnnouncementId,
  validateAnnouncementBody,
  announcementController.updateAnnouncement,
);

announcementRouter.patch(
  "/:id",
  validateAnnouncementId,
  validateAnnouncementPatch,
  announcementController.patchAnnouncement,
);

announcementRouter.delete(
  "/:id",
  validateAnnouncementId,
  announcementController.deleteAnnouncement,
);