import { themeMessages } from "@main/shared/constants";
import CmsKit from "api/models/cmskitModel";
import Cms from "api/models/cmsModel";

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
    .select("_id h1 h3 urlTxt displayText orderOnHeader pageType")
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
