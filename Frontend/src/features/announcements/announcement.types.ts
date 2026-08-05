export type Category = {
  id: number
  name: string
}

export type CategoryOption = {
  value: number
  label: string
}

export type Announcement = {
  id: number
  title: string
  content: string
  publishedAt: string
  updatedAt: string
  categories: Category[]
}

export type CreateAnnouncementInput = {
  title: string
  content: string
  publishedAt: string
  categoryIds: number[]
}

export type UpdateAnnouncementInput = {
  title: string
  content: string
  publishedAt: string
  categoryIds: number[]
}