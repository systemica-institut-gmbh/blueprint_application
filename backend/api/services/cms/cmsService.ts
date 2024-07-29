import { themeMessages } from "@main/shared/constants";
import CmsKit from "api/models/cmskitModel";
import Cms from "api/models/cmsModel";
import fs from "fs/promises";
import { createSiteMap } from "@blueprint/backend/api/utils/createSitemap";
import { createRobotsTxt } from "@blueprint/backend/api/utils/createRobotsTxt";
import { CmsData, CMSQuery, PageJsonItem, UpdateSettingsParams } from "@main/shared/interfaces/cmsInterface";

/**
 * Retrieves all CMS pages by type and includes associated kits.
 * @param {object} kit - The kit object.
 * @param {number} pageType - The type of the page.
 * @returns {Promise<Object>} The result of the retrieval operation, including pages and kits.
 */
export const getAllPagesByTypeService = async (kit: object, pageType: number): Promise<Object> => {
  // Find all CMS pages of the specified pageType that are not deleted
  const pages = await Cms.find({
    isDeleted: 0,
    pageType: pageType,
  })
    .select("_id h1 h3 urlTxt pageType")
    .lean();

  let finalData: any[] = pages; // Initialize finalData with found pages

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

export const checkPageExistService = async (urlTxt: string, id?: string): Promise<Object> => {
  {
    const query: { urlTxt: any; isDeleted: number; _id?: { $ne: any } } = {
      urlTxt: urlTxt,
      isDeleted: 0,
    };

    if (id) {
      query._id = { $ne: id }; // Exclude the record with the specified ID
    }

    const data = await Cms.findOne(query).select("-__v -_id -urlTxt -createdAt");

    if (data) {
      return {
        status: 409,
        message: themeMessages.H1Exist,
      };
    }

    return {
      status: 200,
      message: themeMessages?.Success,
    };
  }
};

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

export const deleteFileService = async (fullPath: string): Promise<Object> => {
  try {
    const fileExists = await fs
      .access(fullPath)
      .then(() => true)
      .catch(() => false);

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

export const updateSettingsService = async (params: UpdateSettingsParams): Promise<Object> => {
  const { baseUrl, id: cmsId, urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, h1, h3, pageType } = params;
  let checkExist = await Cms.findOne({
    urlTxt: urlTxt,
    _id: { $ne: cmsId },
  });

  if (checkExist) {
    return {
      status: 409,
      message: themeMessages.H1Exist,
    };
  }

  const pageData = await Cms.findOne({ _id: cmsId });
  if (pageData) {
    const [_, base64String] = picture?.split(":");

    let data = {
      indexPage: indexPage,
      structuredData: structuredData,
      metaTitle: metaTitle,
      metaDesc: metaDesc,
      metaKeywords: metaKeywords,
      urlTxt: urlTxt,
      h1: h1,
      h3: h3,
      picture: base64String ? picture : pageData?.picture,
      pageType: pageType,
    };

    Object.assign(pageData, data);

    await pageData.save();

    const pageList = await Cms.find({ isDeleted: 0 }).select("_id h1 h3 urlTxt pageType").lean();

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

export const updateKitService = async (cmsId: string, cmsKit: PageJsonItem[]): Promise<Object> => {
  const pageData = await Cms.findOne({ _id: cmsId });
  if (pageData) {
    // Delete all matched
    await CmsKit.deleteMany({ cmsId });

    if (cmsKit && cmsKit?.length > 0) {
      await Promise.all(
        cmsKit?.map(async (itemKit: PageJsonItem, i: number) => {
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

export const saveCmsService = async (params: UpdateSettingsParams): Promise<Object> => {
  const { baseUrl, urlTxt, picture, indexPage, structuredData, metaTitle, metaDesc, metaKeywords, h1, h3, pageType, cmsKit } = params;
  let checkExist = await Cms.findOne({ urlTxt: urlTxt });
  if (checkExist) {
    return {
      status: 409,
      message: themeMessages.H1Exist,
    };
  }

  let pictureStr = null;
  if (picture) {
    const [_, base64String] = picture?.split(":");
    pictureStr = base64String;
  }
  let createData = new Cms({
    indexPage: indexPage,
    structuredData: structuredData,
    metaTitle: metaTitle,
    metaDesc: metaDesc,
    metaKeywords: metaKeywords,
    urlTxt: urlTxt,
    h1: h1,
    h3: h3,
    picture: pictureStr,
    pageType: pageType,
  });

  await createData.save();

  const cmsId = createData?._id;
  // Delete all matched
  await CmsKit.deleteMany({ cmsId });

  if (cmsKit && cmsKit?.length > 0) {
    await Promise.all(
      cmsKit?.map(async (itemKit: PageJsonItem, i: number) => {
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

  const pageList = await Cms.find({ isDeleted: 0 }).select("_id h1 h3 urlTxt pageType").lean();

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

export const getAllPagesService = async (page: number, limit: number, searchQuery: string): Promise<Object> => {
  // MongoDB query
  let query: CMSQuery = {
    isDeleted: 0,
  };

  let list = [];
  let totalCount = 0;
  if (page && limit) {
    // Calculate skip
    const skip = (page - 1) * limit;

    // If search query is provided, add it to the MongoDB query
    if (searchQuery) {
      query.$or = [{ h1: { $regex: searchQuery, $options: "i" } }];
    }

    // Find CMS entries matching the query, applying pagination
    list = await Cms.find(query).collation({ locale: "de", strength: 2 }).skip(skip).limit(limit);

    // Get total count of documents matching the query
    totalCount = await Cms.countDocuments(query);
  }

  return {
    status: 200,
    message: themeMessages.DataRetrivedSuccess,
    data: { list, totalCount, page, limit },
  };
};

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

export const getPageByIdService = async (id: string): Promise<Object> => {
  const data: CmsData | null = await Cms.findOne({ _id: id, isDeleted: 0 }).select("-__v -urlTxt -createdAt -isDeleted").lean();

  if (data !== null) {
    const kits = await CmsKit.find({ cmsId: data._id }).select("-__v -cmsId -createdAt -_id").sort({ position: 1 }).lean();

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

export const getPageByUrlTxtService = async (urlTxt: string): Promise<Object> => {
  const data: CmsData | null = await Cms.findOne({
    urlTxt: urlTxt,
    isDeleted: 0,
  })
    .select("-__v -urlTxt -createdAt -isDeleted")
    .lean();

  if (data !== null) {
    const kits = await CmsKit.find({ cmsId: data._id }).select("-__v -cmsId -createdAt -_id").sort({ position: 1 }).lean();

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
