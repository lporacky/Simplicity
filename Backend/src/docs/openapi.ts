export const openApiDocument = {
  openapi: "3.0.3",

  info: {
    title: "Simplicity API",
    version: "1.0.0",
    description:
      "REST API for managing announcements and categories.",
  },

  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server",
    },
  ],

  tags: [
    {
      name: "Announcements",
      description: "Create, read, update, and delete announcements.",
    },
    {
      name: "Categories",
      description: "Read the available announcement categories.",
    },
  ],

  components: {
    parameters: {
      AnnouncementId: {
        name: "id",
        in: "path",
        required: true,
        description: "Positive integer identifying an announcement.",
        schema: {
          type: "integer",
          minimum: 1,
        },
        example: 1,
      },
    },

    schemas: {
      Category: {
        type: "object",
        required: ["id", "name"],
        properties: {
          id: {
            type: "integer",
            minimum: 1,
            description: "Unique category identifier.",
            example: 1,
          },
          name: {
            type: "string",
            description: "Category name.",
            example: "Important",
          },
        },
      },

      Announcement: {
        type: "object",
        required: [
          "id",
          "title",
          "content",
          "publishedAt",
          "updatedAt",
          "categories",
        ],
        properties: {
          id: {
            type: "integer",
            minimum: 1,
            description: "Unique announcement identifier.",
            example: 12,
          },
          title: {
            type: "string",
            description: "Announcement title.",
            example: "Scheduled system maintenance",
          },
          content: {
            type: "string",
            description: "Announcement content.",
            example:
              "The system will be unavailable from 18:00 to 20:00.",
          },
          publishedAt: {
            type: "string",
            format: "date-time",
            description: "Publication date and time.",
            example: "2026-08-07T16:00:00.000Z",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            description:
              "Date and time when the announcement was last updated.",
            example: "2026-08-07T14:30:00.000Z",
          },
          categories: {
            type: "array",
            description:
              "Categories assigned to the announcement.",
            items: {
              $ref: "#/components/schemas/Category",
            },
            example: [
              {
                id: 1,
                name: "Important",
              },
            ],
          },
        },
      },

      AnnouncementInput: {
        type: "object",
        description:
          "Complete announcement data used when creating or replacing an announcement.",
        required: [
          "title",
          "content",
          "publishedAt",
          "categoryIds",
        ],
        properties: {
          title: {
            type: "string",
            minLength: 1,
            description:
              "Non-empty announcement title. Surrounding whitespace is removed.",
            example: "Scheduled system maintenance",
          },
          content: {
            type: "string",
            minLength: 1,
            description:
              "Non-empty announcement content. Surrounding whitespace is removed.",
            example:
              "The system will be unavailable from 18:00 to 20:00.",
          },
          publishedAt: {
            type: "string",
            format: "date-time",
            description: "Valid publication date and time.",
            example: "2026-08-07T16:00:00.000Z",
          },
          categoryIds: {
            type: "array",
            minItems: 1,
            description:
              "At least one existing category ID is required.",
            items: {
              type: "integer",
              minimum: 1,
            },
            example: [1, 2],
          },
        },
      },

      AnnouncementPatch: {
        type: "object",
        description:
          "Fields to update. At least one supported field must be provided.",
        minProperties: 1,
        properties: {
          title: {
            type: "string",
            minLength: 1,
            description:
              "Non-empty announcement title. Surrounding whitespace is removed.",
            example: "Updated maintenance information",
          },
          content: {
            type: "string",
            minLength: 1,
            description:
              "Non-empty announcement content. Surrounding whitespace is removed.",
            example:
              "Maintenance has been moved to 19:00.",
          },
          publishedAt: {
            type: "string",
            format: "date-time",
            description: "Valid publication date and time.",
            example: "2026-08-07T17:00:00.000Z",
          },
          categoryIds: {
            type: "array",
            minItems: 1,
            description:
              "Non-empty array containing existing positive category IDs.",
            items: {
              type: "integer",
              minimum: 1,
            },
            example: [2],
          },
        },
      },

      Error: {
        type: "object",
        required: ["message"],
        properties: {
          message: {
            type: "string",
            description: "Human-readable error description.",
            example: "Announcement not found",
          },
        },
      },
    },

    responses: {
      BadRequest: {
        description:
          "The request parameters or request body are invalid.",
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Error",
            },
            examples: {
              invalidId: {
                summary: "Invalid announcement ID",
                value: {
                  message: "Invalid announcement ID",
                },
              },
              invalidBody: {
                summary: "Invalid request body",
                value: {
                  message: "Title is required",
                },
              },
              invalidCategories: {
                summary: "A category does not exist",
                value: {
                  message:
                    "One or more categories do not exist",
                },
              },
            },
          },
        },
      },

      AnnouncementNotFound: {
        description: "The announcement does not exist.",
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Error",
            },
            example: {
              message: "Announcement not found",
            },
          },
        },
      },

      InternalServerError: {
        description: "An unexpected server error occurred.",
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Error",
            },
            example: {
              message: "Internal server error",
            },
          },
        },
      },
    },
  },

  paths: {
    "/api/categories": {
      get: {
        tags: ["Categories"],
        summary: "Get all categories",
        description:
          "Returns all categories ordered alphabetically by name.",
        operationId: "getCategories",
        responses: {
          "200": {
            description:
              "The list of categories was returned successfully.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Category",
                  },
                },
                example: [
                  {
                    id: 1,
                    name: "Important",
                  },
                  {
                    id: 2,
                    name: "Maintenance",
                  },
                ],
              },
            },
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },
    },

    "/api/announcements": {
      get: {
        tags: ["Announcements"],
        summary: "Get announcements",
        description:
          "Returns announcements ordered by their last update time in descending order. Results can be filtered by a search term and category IDs.",
        operationId: "getAnnouncements",
        parameters: [
          {
            name: "search",
            in: "query",
            required: false,
            description:
              "Non-empty case-insensitive search term matched against the title and content.",
            schema: {
              type: "string",
              minLength: 1,
            },
            example: "maintenance",
          },
          {
            name: "categoryIds",
            in: "query",
            required: false,
            description:
              "Comma-separated positive category IDs. An announcement is returned when it belongs to at least one of the selected categories.",
            schema: {
              type: "string",
              pattern: "^[1-9][0-9]*(,[1-9][0-9]*)*$",
            },
            example: "1,2",
          },
        ],
        responses: {
          "200": {
            description:
              "The announcements were returned successfully.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Announcement",
                  },
                },
                example: [
                  {
                    id: 12,
                    title: "Scheduled system maintenance",
                    content:
                      "The system will be unavailable from 18:00 to 20:00.",
                    publishedAt:
                      "2026-08-07T16:00:00.000Z",
                    updatedAt:
                      "2026-08-07T14:30:00.000Z",
                    categories: [
                      {
                        id: 1,
                        name: "Important",
                      },
                      {
                        id: 2,
                        name: "Maintenance",
                      },
                    ],
                  },
                ],
              },
            },
          },

          "400": {
            description:
              "One or more filter parameters are invalid.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                examples: {
                  invalidSearch: {
                    summary: "Empty search term",
                    value: {
                      message:
                        "Search must be a non-empty string",
                    },
                  },
                  invalidCategoryFormat: {
                    summary: "Invalid category filter format",
                    value: {
                      message:
                        "Category IDs must be comma-separated integers",
                    },
                  },
                  invalidCategoryIds: {
                    summary: "Invalid category IDs",
                    value: {
                      message:
                        "Category IDs must be positive integers",
                    },
                  },
                },
              },
            },
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },

      post: {
        tags: ["Announcements"],
        summary: "Create an announcement",
        description:
          "Creates an announcement and connects it to the selected categories.",
        operationId: "createAnnouncement",
        requestBody: {
          required: true,
          description: "Complete announcement data.",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/AnnouncementInput",
              },
              example: {
                title: "Scheduled system maintenance",
                content:
                  "The system will be unavailable from 18:00 to 20:00.",
                publishedAt:
                  "2026-08-07T16:00:00.000Z",
                categoryIds: [1, 2],
              },
            },
          },
        },
        responses: {
          "201": {
            description:
              "The announcement was created successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Announcement",
                },
              },
            },
          },

          "400": {
            description:
              "The request body is invalid or one of the selected categories does not exist.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                examples: {
                  missingBody: {
                    summary: "Missing request body",
                    value: {
                      message: "Request body is required",
                    },
                  },
                  missingTitle: {
                    summary: "Missing title",
                    value: {
                      message: "Title is required",
                    },
                  },
                  missingContent: {
                    summary: "Missing content",
                    value: {
                      message: "Content is required",
                    },
                  },
                  invalidDate: {
                    summary: "Invalid publication date",
                    value: {
                      message:
                        "A valid publication date is required",
                    },
                  },
                  invalidCategoryIds: {
                    summary: "Invalid category IDs",
                    value: {
                      message:
                        "At least one valid category ID is required",
                    },
                  },
                  categoryNotFound: {
                    summary: "Category does not exist",
                    value: {
                      message:
                        "One or more categories do not exist",
                    },
                  },
                },
              },
            },
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },
    },

    "/api/announcements/{id}": {
      get: {
        tags: ["Announcements"],
        summary: "Get an announcement by ID",
        description:
          "Returns one announcement together with its categories.",
        operationId: "getAnnouncementById",
        parameters: [
          {
            $ref: "#/components/parameters/AnnouncementId",
          },
        ],
        responses: {
          "200": {
            description:
              "The announcement was returned successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Announcement",
                },
              },
            },
          },

          "400": {
            $ref: "#/components/responses/BadRequest",
          },

          "404": {
            $ref: "#/components/responses/AnnouncementNotFound",
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },

      put: {
        tags: ["Announcements"],
        summary: "Replace an announcement",
        description:
          "Replaces all editable announcement fields and resets its category connections to the supplied category IDs.",
        operationId: "updateAnnouncement",
        parameters: [
          {
            $ref: "#/components/parameters/AnnouncementId",
          },
        ],
        requestBody: {
          required: true,
          description:
            "Complete replacement data. All fields are required.",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/AnnouncementInput",
              },
              example: {
                title: "Updated maintenance information",
                content:
                  "The system will be unavailable from 19:00 to 21:00.",
                publishedAt:
                  "2026-08-07T17:00:00.000Z",
                categoryIds: [2],
              },
            },
          },
        },
        responses: {
          "200": {
            description:
              "The announcement was replaced successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Announcement",
                },
              },
            },
          },

          "400": {
            $ref: "#/components/responses/BadRequest",
          },

          "404": {
            $ref: "#/components/responses/AnnouncementNotFound",
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },

      patch: {
        tags: ["Announcements"],
        summary: "Partially update an announcement",
        description:
          "Updates only the provided fields. At least one supported field must be included.",
        operationId: "patchAnnouncement",
        parameters: [
          {
            $ref: "#/components/parameters/AnnouncementId",
          },
        ],
        requestBody: {
          required: true,
          description:
            "Announcement fields that should be updated.",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/AnnouncementPatch",
              },
              examples: {
                updateTitle: {
                  summary: "Update the title",
                  value: {
                    title: "Updated maintenance information",
                  },
                },
                updateCategories: {
                  summary: "Replace assigned categories",
                  value: {
                    categoryIds: [1, 2],
                  },
                },
                updateMultipleFields: {
                  summary: "Update multiple fields",
                  value: {
                    title: "Updated maintenance information",
                    publishedAt:
                      "2026-08-07T17:00:00.000Z",
                    categoryIds: [2],
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description:
              "The announcement was updated successfully.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Announcement",
                },
              },
            },
          },

          "400": {
            description:
              "The ID or request body is invalid, or one of the selected categories does not exist.",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/Error",
                },
                examples: {
                  invalidId: {
                    summary: "Invalid announcement ID",
                    value: {
                      message: "Invalid announcement ID",
                    },
                  },
                  missingBody: {
                    summary: "Missing request body",
                    value: {
                      message: "Request body is required",
                    },
                  },
                  emptyPatch: {
                    summary: "No supported fields supplied",
                    value: {
                      message:
                        "At least one field must be provided",
                    },
                  },
                  invalidTitle: {
                    summary: "Invalid title",
                    value: {
                      message:
                        "Title must be a non-empty string",
                    },
                  },
                  invalidContent: {
                    summary: "Invalid content",
                    value: {
                      message:
                        "Content must be a non-empty string",
                    },
                  },
                  invalidDate: {
                    summary: "Invalid publication date",
                    value: {
                      message:
                        "Publication date must be a valid date",
                    },
                  },
                  invalidCategoryIds: {
                    summary: "Invalid category IDs",
                    value: {
                      message:
                        "Category IDs must be a non-empty array of positive integers",
                    },
                  },
                  categoryNotFound: {
                    summary: "Category does not exist",
                    value: {
                      message:
                        "One or more categories do not exist",
                    },
                  },
                },
              },
            },
          },

          "404": {
            $ref: "#/components/responses/AnnouncementNotFound",
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },

      delete: {
        tags: ["Announcements"],
        summary: "Delete an announcement",
        description:
          "Permanently deletes the selected announcement.",
        operationId: "deleteAnnouncement",
        parameters: [
          {
            $ref: "#/components/parameters/AnnouncementId",
          },
        ],
        responses: {
          "204": {
            description:
              "The announcement was deleted successfully. The response has no body.",
          },

          "400": {
            $ref: "#/components/responses/BadRequest",
          },

          "404": {
            $ref: "#/components/responses/AnnouncementNotFound",
          },

          "500": {
            $ref: "#/components/responses/InternalServerError",
          },
        },
      },
    },
  },
} as const;