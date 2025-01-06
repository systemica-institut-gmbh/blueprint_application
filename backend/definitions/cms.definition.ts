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
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "get",
  path: "/api/cms/getAll",
  summary: "[APPLICATION_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CMS"],
  request: {
    query: getAllPagesSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/getAllByPageType",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/getByUrlTxt",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/getById",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/checkPageExist",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/updateSettings",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/updateKit",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/cms/deleteById",
  summary: "[APPLICATION_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CMS"],
  request: {
    query: deleteAndGetByIdSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "post",
  path: "/api/cms/saveFile",
  summary: "[APPLICATION_BACKEND]",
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
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/cms/deleteFile",
  summary: "[APPLICATION_BACKEND]",
  security: [{ [bearerAuth.name]: [] }],
  tags: ["CMS"],
  request: {
    query: deleteFileSchema,
  },
  responses: {
    200: {
      description: "Successful.",
    },
    201: {
      description: "Created.",
    },
    204: {
      description: "No Content.",
    },
    400: {
      description: "Bad Request.",
    },
    401: {
      description: "Unauthorized.",
    },
    403: {
      description: "Forbidden.",
    },
    404: {
      description: "Not Found.",
    },
    500: {
      description: "Internal Server Error.",
    },
  },
});
