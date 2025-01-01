import { registry, bearerAuth } from "@blueprint/shared/utils/swagger";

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
} from "../api/schemas/cmsSchema";

registry.registerPath({
  method: "post",
  path: "/api/cms/save",
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/save",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [GET] /api/cms/getAll",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/getAllByPageType",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/getByUrlTxt",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/getById",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/checkPageExist",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/updateSettings",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/updateKit",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [DELETE] /api/cms/deleteById",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [POST] /api/cms/saveFile",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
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
  summary: "[APPLICATION_BACKEND] [DELETE] /api/cms/deleteFile",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["Cms"],
  request: {
    query: deleteFileSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
  },
});
