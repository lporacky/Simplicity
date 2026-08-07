-- CreateTable
CREATE TABLE "announcements" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "published_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "announcements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "categories" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_AnnouncementToCategory" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_AnnouncementToCategory_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "announcements_updated_at_idx" ON "announcements"("updated_at");

-- CreateIndex
CREATE UNIQUE INDEX "categories_name_key" ON "categories"("name");

-- CreateIndex
CREATE INDEX "_AnnouncementToCategory_B_index" ON "_AnnouncementToCategory"("B");

-- AddForeignKey
ALTER TABLE "_AnnouncementToCategory" ADD CONSTRAINT "_AnnouncementToCategory_A_fkey" FOREIGN KEY ("A") REFERENCES "announcements"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AnnouncementToCategory" ADD CONSTRAINT "_AnnouncementToCategory_B_fkey" FOREIGN KEY ("B") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;



-- Seed default categories
INSERT INTO "categories" ("name")
VALUES
    ('City'),
    ('Community events'),
    ('Crime & Safety'),
    ('Culture'),
    ('Discounts & Benefits'),
    ('Emergencies'),
    ('For Seniors'),
    ('Health'),
    ('Kids & Family')
ON CONFLICT ("name") DO NOTHING;

-- Seed example announcements
INSERT INTO "announcements" (
    "title",
    "content",
    "published_at",
    "updated_at"
)
VALUES
    (
        'Welcome to Simplicity',
        'Welcome to the announcement management application. Here you can view and manage important company announcements.',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'Scheduled System Maintenance',
        'The system will be temporarily unavailable on Saturday from 20:00 to 22:00 due to scheduled maintenance.',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'Company Meeting',
        'The monthly company meeting will take place on Monday at 10:00 in the main conference room.',
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    );

-- Assign categories to the example announcements
-- Assign categories to the example announcements
INSERT INTO "_AnnouncementToCategory" ("A", "B")
SELECT announcement."id", category."id"
FROM "announcements" AS announcement
CROSS JOIN "categories" AS category
WHERE announcement."title" = 'Welcome to Simplicity'
  AND category."name" IN ('City', 'Community events')
ON CONFLICT ("A", "B") DO NOTHING;

INSERT INTO "_AnnouncementToCategory" ("A", "B")
SELECT announcement."id", category."id"
FROM "announcements" AS announcement
CROSS JOIN "categories" AS category
WHERE announcement."title" = 'Scheduled System Maintenance'
  AND category."name" IN ('City', 'Emergencies')
ON CONFLICT ("A", "B") DO NOTHING;

INSERT INTO "_AnnouncementToCategory" ("A", "B")
SELECT announcement."id", category."id"
FROM "announcements" AS announcement
CROSS JOIN "categories" AS category
WHERE announcement."title" = 'Company Meeting'
  AND category."name" IN ('City', 'Community events')
ON CONFLICT ("A", "B") DO NOTHING;