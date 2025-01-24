import { themeMessages } from "@shared/constants";
import CmsKit from "../../models/cmskitModel";
import { ICms } from "../../models/cmsModel";
import Cms from "../../models/cmsModel";
import fs from "fs/promises";
import { createSiteMap } from "@blueprint/backend/api/utils/createSitemap";
import { createRobotsTxt } from "@blueprint/backend/api/utils/createRobotsTxt";
import {
  CmsData,
  CMSQuery,
  PageJsonItem,
  UpdateSettingsParams,
} from "@shared/interfaces/cmsInterface";

/**
 * Retrieves all CMS pages by type and includes associated kits.
 * @param {object} kit - The kit object to fetch associated kits.
 * @param {number} pageType - The type of the page to filter by.
 * @returns {Promise<Object>} The result of the retrieval operation, including pages and kits.
 */
export const getAllPagesByTypeService = async (
  kit: object,
  pageType: number
): Promise<Object> => {
  // Find all CMS pages of the specified pageType that are not deleted
  const pages = await Cms.find({
    isDeleted: 0,
    pageType: pageType,
  })
    .select("_id page urlTxt pageType")
    .lean();

  let finalData = pages; // Initialize finalData with found pages

  // If pages are found and kit is requested, fetch associated kits for each page
  if (pages?.length > 0 && kit) {
    finalData = []; // Reset finalData array
    await Promise.all(
      pages?.map(async (item) => {
        // Find kits associated with the current page (_id)
        const kits = await CmsKit.find({ cmsId: item._id })
          .select("-__v -cmsId -createdAt -_id")
          .sort({ position: 1 }) // Sort kits by position ascending
          .lean();

        // Parse componentObj and componentArr fields from JSON strings to objects
        const parsedKits = kits.map((kit) => {
          const parsedComponentObj = JSON.parse(kit.componentObj);
          const parsedComponentArr = JSON.parse(kit.componentArr);
          return {
            ...kit,
            componentObj: parsedComponentObj,
            componentArr: parsedComponentArr,
          };
        });

        // Push page object with associated kits to finalData array
        finalData.push({ ...item, kit: parsedKits });
      })
    );
  }

  // Return result with status, message, and finalData (pages with kits)
  return {
    status: 200,
    message: themeMessages.DataRetrivedSuccess,
    data: finalData,
  };
};

/**
 * Checks if a page with the specified URL text exists, excluding a specific ID if provided.
 * @param {string} urlTxt - The URL text to check for existence.
 * @param {string} [id] - Optional ID to exclude from the check.
 * @returns {Promise<Object>} The result of the existence check.
 */
export const checkPageExistService = async (
  urlTxt: string,
  id?: string
): Promise<Object> => {
  const query: {
    urlTxt: string;
    isDeleted: number;
    _id?: { $ne: string | undefined };
  } = {
    urlTxt: urlTxt,
    isDeleted: 0,
  };

  if (id) {
    query._id = { $ne: id }; // Exclude the record with the specified ID
  }

  const data = await Cms.findOne(query).select("-__v -_id -createdAt");

  if (data) {
    return {
      status: 409,
      message: themeMessages.URLExist,
    };
  }

  return {
    status: 200,
    message: themeMessages?.Success,
  };
};

/**
 * Saves a file with the given filename.
 * @param {string} filename - The name of the file to save.
 * @returns {Promise<Object>} The result of the file saving operation.
 */
export const saveFileService = async (filename: string): Promise<Object> => {
  try {
    return {
      status: 200,
      message: themeMessages.FileSavedSuccess,
      data: filename,
    };
  } catch (error) {
    return {
      status: 500,
      message: themeMessages.FileSavedErr,
    };
  }
};

/**
 * Deletes a file at the specified path.
 * @param {string} fullPath - The full path to the file to delete.
 * @returns {Promise<Object>} The result of the file deletion operation.
 */
export const deleteFileService = async (fullPath: string): Promise<Object> => {
  try {
    // Check if the file exists
    const fileExists = await fs
      .access(fullPath)
      .then(() => true)
      .catch(() => false);

    // If the file exists, delete it
    if (fileExists) {
      await fs.unlink(fullPath);
    }

    return {
      status: 200,
      message: themeMessages.FileDeleted,
    };
  } catch (error) {
    return {
      status: 500,
      message: themeMessages.FileDeleteError,
    };
  }
};

/**
 * Updates the settings for a CMS page based on the provided parameters.
 * @param {UpdateSettingsParams} params - The parameters to update the CMS page settings.
 * @returns {Promise<Object>} The result of the settings update operation.
 */
export const updateSettingsService = async (
  params: UpdateSettingsParams
): Promise<Object> => {
  const {
    baseUrl,
    id: cmsId,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    page,
    urlTxt,
    pageType,
  } = params;

  // Check if a page with the same URL text already exists
  let checkExist = await Cms.findOne({
    urlTxt: urlTxt,
    isDeleted: 0,
    _id: { $ne: cmsId },
  });
  if (checkExist) {
    return {
      status: 409,
      message: themeMessages.URLExist,
    };
  }

  // Find the page data by ID
  const pageData = await Cms.findOne({ _id: cmsId });
  if (pageData) {
    // Update page data with provided parameters
    let data = {
      indexPage: indexPage,
      structuredData: structuredData,
      metaTitle: metaTitle,
      metaDesc: metaDesc,
      metaKeywords: metaKeywords,
      page: page,
      urlTxt: urlTxt,
      picture: picture,
      pageType: pageType,
    };

    Object.assign(pageData, data);

    // Save updated page data
    await pageData.save();

    // Generate a list of URLs for the site map
    const pageList = await Cms.find({ isDeleted: 0 })
      .select("_id page urlTxt pageType")
      .lean();

    let urls: string[] = [];
    if (Array.isArray(pageList) && pageList.length > 0) {
      pageList.forEach((item) => {
        let link: string;

        switch (item.pageType) {
          case 2:
            link = `${baseUrl}/help/${item.urlTxt}`;
            break;
          case 3:
            link = `${baseUrl}/blog/${item.urlTxt}`;
            break;
          default:
            link = `${baseUrl}/n/${item.urlTxt}`;
            break;
        }
        urls.push(link);
      });
    }
    await createSiteMap({ urls });
    baseUrl && (await createRobotsTxt(baseUrl));

    return {
      status: 200,
      message: themeMessages.SavedSuccess,
    };
  } else {
    return {
      status: 500,
      message: themeMessages.PageNotFound,
    };
  }
};

/**
 * Updates the kit for a CMS page.
 * @param {string} cmsId - The ID of the CMS page to update.
 * @param {PageJsonItem[]} cmsKit - The new kit items to associate with the page.
 * @returns {Promise<Object>} The result of the kit update operation.
 */
export const updateKitService = async (
  cmsId: string,
  cmsKit: PageJsonItem[]
): Promise<Object> => {
  const pageData = await Cms.findOne({ _id: cmsId });
  if (pageData) {
    // Delete all existing kits associated with the page
    await CmsKit.deleteMany({ cmsId });

    if (cmsKit && cmsKit?.length > 0) {
      await Promise.all(
        cmsKit?.map(async (itemKit: PageJsonItem, i: number) => {
          // Create new kit data
          const kitData = await new CmsKit({
            cmsId: cmsId,
            componentName: itemKit?.component,
            componentArr: JSON.stringify(itemKit?.componentArr) || null,
            componentObj: JSON.stringify(itemKit?.componentObj) || null,
            position: i + 1,
          });

          return kitData?.save();
        })
      );
    }

    return {
      status: 200,
      message: themeMessages.PageSavedSuccess,
    };
  } else {
    return {
      status: 500,
      message: themeMessages.PageNotFound,
    };
  }
};

/**
 * Saves a new CMS page and associated kits.
 * @param {UpdateSettingsParams} params - The parameters to create the new CMS page.
 * @returns {Promise<Object>} The result of the page creation operation.
 */
export const saveCmsService = async (
  params: UpdateSettingsParams
): Promise<Object> => {
  const {
    baseUrl,
    urlTxt,
    picture,
    indexPage,
    structuredData,
    metaTitle,
    metaDesc,
    metaKeywords,
    page,
    pageType,
    cmsKit,
  } = params;

  // Check if a page with the same URL text already exists
  let checkExist = await Cms.findOne({ urlTxt: urlTxt, isDeleted: 0 });
  if (checkExist) {
    return {
      status: 409,
      message: themeMessages.URLExist,
    };
  }

  // Create a new CMS page
  let createData = new Cms({
    indexPage: indexPage,
    structuredData: structuredData,
    metaTitle: metaTitle,
    metaDesc: metaDesc,
    metaKeywords: metaKeywords,
    urlTxt: urlTxt,
    page: page,
    picture: picture,
    pageType: pageType,
  });

  await createData.save();

  const cmsId = createData?._id;

  // Delete all existing kits for the new CMS page
  await CmsKit.deleteMany({ cmsId });

  if (cmsKit && cmsKit?.length > 0) {
    await Promise.all(
      cmsKit?.map(async (itemKit: PageJsonItem, i: number) => {
        // Create and save new kits
        const kitData = await new CmsKit({
          cmsId: cmsId,
          componentName: itemKit?.component,
          componentArr: JSON.stringify(itemKit?.componentArr) || null,
          componentObj: JSON.stringify(itemKit?.componentObj) || null,
          position: i + 1,
        });

        return kitData?.save();
      })
    );
  }

  // Generate a list of URLs for the site map
  const pageList = await Cms.find({ isDeleted: 0 })
    .select("_id page urlTxt pageType")
    .lean();

  let urls: string[] = [];
  if (Array.isArray(pageList) && pageList.length > 0) {
    pageList.forEach((item) => {
      let link: string;
      switch (item.pageType) {
        case 2:
          link = `${baseUrl}/help/${item.urlTxt}`;
          break;
        case 3:
          link = `${baseUrl}/blog/${item.urlTxt}`;
          break;
        default:
          link = `${baseUrl}/n/${item.urlTxt}`;
          break;
      }
      urls.push(link);
    });
  }
  await createSiteMap({ urls });
  baseUrl && (await createRobotsTxt(baseUrl));

  return {
    status: 200,
    message: themeMessages.PageSavedSuccess,
    data: createData,
  };
};

/**
 * Retrieves a paginated list of CMS pages with optional search query and type filtering.
 * @param {number} page - The page number to retrieve.
 * @param {number} limit - The number of items per page.
 * @param {number} type - The type of CMS pages to filter. If 0, retrieves all pages.
 * @param {string} searchQuery - Optional search query to filter results.
 * @returns {Promise<Object>} The result of the retrieval operation, including the list of pages.
 */
export const getAllPagesService = async (
  page: number,
  limit: number,
  type: number[] | null,
  searchQuery: string
): Promise<Object> => {
  // MongoDB query
  let query: CMSQuery = {
    isDeleted: 0,
  };

  // If type, add type filtering to the query
  if (type) {
    query.pageType = type;
  }

  let list: ICms[] = [];
  let totalCount = 0;
  if (page && limit) {
    // Calculate skip
    const skip = (page - 1) * limit;

    // If search query is provided, add it to the MongoDB query
    if (searchQuery) {
      query.$or = [{ page: { $regex: searchQuery, $options: "i" } }];
    }

    // Find CMS entries matching the query, applying pagination
    list = await Cms.find(query)
      .collation({ locale: "de", strength: 2 })
      .skip(skip)
      .limit(limit);

    // Get total count of documents matching the query
    totalCount = await Cms.countDocuments(query);
  }

  return {
    status: 200,
    message: themeMessages.DataRetrivedSuccess,
    data: { list, totalCount, page, limit },
  };
};

/**
 * Deletes a CMS page by its ID.
 * @param {string} id - The ID of the CMS page to delete.
 * @returns {Promise<Object>} The result of the deletion operation.
 */
export const deleteByIdService = async (id: string): Promise<Object> => {
  // Find and delete the CMS document by id
  const updatedCms: CmsData | null = await Cms.findOneAndUpdate(
    {
      _id: id,
      isDeleted: 0,
    },
    {
      $set: {
        isDeleted: 1,
        deletedAt: new Date(),
      },
    },
    {
      new: true,
    }
  );

  if (updatedCms !== null) {
    // Also delete associated kits
    await CmsKit.deleteMany({ cmsId: updatedCms._id });

    return {
      status: 200,
      message: themeMessages.PageDeletedSuccess,
      data: { ...updatedCms, kit: [] },
    };
  } else {
    return {
      status: 404,
      message: themeMessages.PageNotFound,
    };
  }
};

/**
 * Retrieves a CMS page by its ID.
 * @param {string} id - The ID of the CMS page to retrieve.
 * @returns {Promise<Object>} The result of the retrieval operation, including the page data and associated kits.
 */
export const getPageByIdService = async (id: string): Promise<Object> => {
  // Find the CMS page by ID
  const data = await Cms.findOne({ _id: id, isDeleted: 0 }).select(
    "-__v -createdAt -isDeleted"
  );

  if (data !== null) {
    // Find associated kits for the CMS page
    const kits = await CmsKit.find({ cmsId: data._id })
      .select("-__v -cmsId -createdAt -_id")
      .sort({ position: 1 })
      .lean();

    return {
      status: 200,
      message: themeMessages.DataRetrivedSuccess,
      data: { ...data, kit: kits },
    };
  } else {
    return {
      status: 404,
      message: themeMessages.DataNotFound,
    };
  }
};

/**
 * Retrieves a CMS page by its URL text.
 * @param {string} urlTxt - The URL text of the CMS page to retrieve.
 * @returns {Promise<Object>} The result of the retrieval operation, including the page data and associated kits.
 */
export const getPageByUrlTxtService = async (
  urlTxt: string
): Promise<Object> => {
  // Find the CMS page by URL text
  const data = await Cms.findOne({
    urlTxt: urlTxt,
    isDeleted: 0,
  }).select("-__v -createdAt -isDeleted");

  if (data !== null) {
    // Find associated kits for the CMS page
    const kits = await CmsKit.find({ cmsId: data._id })
      .select("-__v -cmsId -createdAt -_id")
      .sort({ position: 1 })
      .lean();

    return {
      status: 200,
      message: themeMessages.DataRetrivedSuccess,
      data: { ...data, kit: kits },
    };
  } else {
    return {
      status: 200,
      message: themeMessages.DataNotFound,
      data: {},
    };
  }
};
