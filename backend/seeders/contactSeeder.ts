import { themeMessages } from "@shared/constants";
import { CmsKit } from "@blueprint/shared/models/cms/cmskitModel";
import { Cms } from "@blueprint/shared/models/cms/cmsModel";
import logger from "@blueprint/shared/utils/logging/logger";

/**
 * Seeds the page into the database if it doesn't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const contactSeeder = async (): Promise<void> => {
  try {
    const urlTxt = "Kontakt";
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
      page: "Kontakt",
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
        componentObj: { title: "Kontakt" },
      },
      {
        component: "H3",
        componentArr: null,
        componentObj: { title: "Wir freuen uns auf Ihre Kontaktaufnahme." },
      },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Um optimal auf Ihre Bedürfnisse eingehen zu können, bitten wir Sie aus den folgenden Kategorien zu wählen.",
        },
      },
      {
        component: "spacer",
        componentArr: null,
        componentObj: { height: "40" },
      },
      {
        component: "multiContactBox",
        componentArr: [
          {
            file: "multiContactBox_1723990455965.svg",
            title: "Eigentümer",
            bodyTxt:
              "Sie sind Eigentümer einer Immobilie oder bereits Kunde bei uns und möchten mit uns in Kontakt treten.",
          },
          {
            file: "multiContactBox_1723990479339.svg",
            title: "Mieter",
            bodyTxt:
              "Sie sind Mieter einer von uns verwalteten Immobilie und möchten mit uns in Kontakt treten.",
          },
          {
            file: "multiContactBox_1723990908136.svg",
            title: "Handwerker",
            bodyTxt:
              "Sie sind an einer Zusammenarbeit oder Kooperation mit uns interessiert.",
          },
          {
            file: "multiContactBox_1723990932787.svg",
            title: "Rechtliche Themen",
            bodyTxt: "Sie haben ein rechtliches Anliegen.",
          },
          {
            file: "multiContactBox_1723990942617.svg",
            title: "Technische Probleme & Datenschutz",
            bodyTxt:
              "Sie haben ein technisches Problem oder es erscheint eine Fehlermeldung. Sie haben ein Anliegen zum Datenschutz",
          },
        ],
        componentObj: { email: process.env.EMAIL_CONTACT || "" },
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

    logger.info("Kontakt page created");
  } catch (error) {
    logger.error(`Error creating home page: ${error}`);
    logger.error(themeMessages.InternalServerError);
  }
};
