import { prisma } from "../../config/prisma.js";
import { AppError } from "../../errors/app-error.js";
import type {
  AnnouncementFilters,
  CreateAnnouncementInput,
  PatchAnnouncementInput,
  UpdateAnnouncementInput,
} from "./announcement.types.js";

async function requireAnnouncement(id: number) {
  const announcement =
    await prisma.announcement.findUnique({
      where: { id },
      include: {
        categories: true,
      },
    });

  if (!announcement) {
    throw new AppError(
      404,
      "Announcement not found",
    );
  }

  return announcement;
}

async function requireCategories(categoryIds: number[]) {
  const uniqueCategoryIds = [...new Set(categoryIds)];

  const categories = await prisma.category.findMany({
    where: {
      id: {
        in: uniqueCategoryIds,
      },
    },
    select: {
      id: true,
    },
  });

  if (
    categories.length !== uniqueCategoryIds.length
  ) {
    throw new AppError(
      400,
      "One or more categories do not exist",
    );
  }

  return uniqueCategoryIds;
}

export function getAnnouncements(
  filters: AnnouncementFilters,
) {
  return prisma.announcement.findMany({
    where: {
      ...(filters.search && {
        OR: [
          {
            title: {
              contains: filters.search,
              mode: "insensitive",
            },
          },
          {
            content: {
              contains: filters.search,
              mode: "insensitive",
            },
          },
        ],
      }),
      ...(filters.categoryIds?.length && {
        categories: {
          some: {
            id: {
              in: filters.categoryIds,
            },
          },
        },
      }),
    },
    include: {
      categories: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export function getAnnouncementById(id: number) {
  return requireAnnouncement(id);
}

export async function createAnnouncement(
  input: CreateAnnouncementInput,
) {
  const categoryIds = await requireCategories(
    input.categoryIds,
  );

  return prisma.announcement.create({
    data: {
      title: input.title.trim(),
      content: input.content.trim(),
      publishedAt: new Date(input.publishedAt),
      categories: {
        connect: categoryIds.map((id) => ({ id })),
      },
    },
    include: {
      categories: true,
    },
  });
}

export async function updateAnnouncement(
  id: number,
  input: UpdateAnnouncementInput,
) {
  const [, categoryIds] = await Promise.all([
    requireAnnouncement(id),
    requireCategories(input.categoryIds),
  ]);

  return prisma.announcement.update({
    where: { id },
    data: {
      title: input.title.trim(),
      content: input.content.trim(),
      publishedAt: new Date(input.publishedAt),
      categories: {
        set: categoryIds.map((categoryId) => ({
          id: categoryId,
        })),
      },
    },
    include: {
      categories: true,
    },
  });
}

export async function patchAnnouncement(
  id: number,
  input: PatchAnnouncementInput,
) {
  const categoryIds =
    input.categoryIds !== undefined
      ? await requireCategories(input.categoryIds)
      : undefined;

  await requireAnnouncement(id);

  return prisma.announcement.update({
    where: { id },
    data: {
      ...(input.title !== undefined && {
        title: input.title.trim(),
      }),
      ...(input.content !== undefined && {
        content: input.content.trim(),
      }),
      ...(input.publishedAt !== undefined && {
        publishedAt: new Date(input.publishedAt),
      }),
      ...(categoryIds !== undefined && {
        categories: {
          set: categoryIds.map((categoryId) => ({
            id: categoryId,
          })),
        },
      }),
    },
    include: {
      categories: true,
    },
  });
}

export async function deleteAnnouncement(id: number) {
  await requireAnnouncement(id);

  return prisma.announcement.delete({
    where: { id },
  });
}