import {
  saveSchema,
  getAllPagesSchema,
  getAllPagesByTypeSchema,
  getPageByUrlTxtSchema,
  deleteAndGetByIdSchema,
  checkPageExistSchema,
  updateSettingsSchema,
  updateKitSchema,
  saveFileSchema,
  deleteFileSchema,
} from "@backend/api/schemas/cmsSchema";

(async () => {
  const { registry, bearerAuth } = await import("../generator");

  registry.registerPath({
    method: "post",
    path: "/api/cms/save",
    summary: "[POST] /api/cms/save",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: saveSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "get",
    path: "/api/cms/getAll",
    summary: "[GET] /api/cms/getAll",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      query: getAllPagesSchema,
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/getAllByPageType",
    summary: "[POST] /api/cms/getAllByPageType",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: getAllPagesByTypeSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/getByUrlTxt",
    summary: "[POST] /api/cms/getByUrlTxt",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: getPageByUrlTxtSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/getById",
    summary: "[POST] /api/cms/getById",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: deleteAndGetByIdSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/checkPageExist",
    summary: "[POST] /api/cms/checkPageExist",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: checkPageExistSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/updateSettings",
    summary: "[POST] /api/cms/updateSettings",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: updateSettingsSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/updateKit",
    summary: "[POST] /api/cms/updateKit",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: updateKitSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "delete",
    path: "/api/cms/deleteById",
    summary: "[DELETE] /api/cms/deleteById",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      query: deleteAndGetByIdSchema,
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "post",
    path: "/api/cms/saveFile",
    summary: "[POST] /api/cms/saveFile",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      body: {
        content: {
          "application/json": { schema: saveFileSchema },
        },
      },
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });

  registry.registerPath({
    method: "delete",
    path: "/api/cms/deleteFile",
    summary: "[DELETE] /api/cms/deleteFile",
    security: [{ [bearerAuth.name]: [] }],
    tags: ["CMS"],
    request: {
      query: deleteFileSchema,
    },
    responses: {
      200: {
        description: "Successful.",
      },
    },
  });
})();
