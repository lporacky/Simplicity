export type CreateAnnouncementInput = {
  title: string;
  content: string;
  publishedAt: string;
  categoryIds: number[];
};

export type UpdateAnnouncementInput = {
  title: string;
  content: string;
  publishedAt: string;
  categoryIds: number[];
};

export type PatchAnnouncementInput = {
  title?: string;
  content?: string;
  publishedAt?: string;
  categoryIds?: number[];
};

export type AnnouncementFilters = {
  search?: string;
  categoryIds?: number[];
};