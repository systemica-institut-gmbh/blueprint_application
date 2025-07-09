import { themeMessages } from "@shared/constants";
import logger from "@blueprint/shared/utils/logging/logger";
import { Cms } from "@blueprint/shared/models/cms/cmsModel";
import { CmsKit } from "@blueprint/shared/models/cms/cmskitModel";

/**
 * Seeds the page into the database if it doesn't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const generalTermsConditionSeeder = async (): Promise<void> => {
  try {
    const urlTxt = "Allgemeine-Geschaeftsbedingungen";
    const checkExist = await Cms.findOne({
      urlTxt: urlTxt,
      isDeleted: { $ne: 1 },
    });

    if (checkExist) {
      return;
    }

    // Create a new CMS page
    const createData = new Cms({
      indexPage: true,
      structuredData: null,
      metaTitle: "",
      metaDesc: "",
      metaKeywords: null,
      urlTxt: urlTxt,
      page: "Allgemeine Geschäftsbedingungen",
      picture: null,
      pageType: 1,
    });

    await createData.save();

    const cmsId = createData._id;

    // Delete all existing kits for the new CMS page
    await CmsKit.deleteMany({ cmsId });

    const cmsKit = [
      {
        component: "H1",
        componentArr: null,
        componentObj: { title: "Allgemeine Geschäftsbedingungen" },
      },
      {
        component: "downloadBox",
        componentArr: null,
        componentObj: {
          file: "downloadBox1725964979233.pdf",
          fileName: "VWED_Leistungskatalog_v1_4.pdf",
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "3" },
      },
      {
        component: "downloadBox",
        componentArr: null,
        componentObj: {
          file: "downloadBox1725964983386.pdf",
          fileName: "VWED_Preisliste 2024.pdf",
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "3" },
      },
      {
        component: "downloadBox",
        componentArr: null,
        componentObj: {
          file: "downloadBox1725964987731.pdf",
          fileName: "VWED_Mieterselbstauskunft.pdf",
        },
      },
    ];

    if (cmsKit.length > 0) {
      await Promise.all(
        cmsKit.map(async (itemKit, i: number) => {
          const kitData = new CmsKit({
            cms: cmsId,
            componentName: itemKit.component,
            componentArr: JSON.stringify(itemKit.componentArr) || null,
            componentObj: JSON.stringify(itemKit.componentObj) || null,
            position: i + 1,
          });

          return kitData.save();
        })
      );
    }

    logger.info("General Terms and conditions page created");
  } catch (error) {
    logger.error(`Error creating home page: ${error}`);
    logger.error(themeMessages.InternalServerError);
  }
};
