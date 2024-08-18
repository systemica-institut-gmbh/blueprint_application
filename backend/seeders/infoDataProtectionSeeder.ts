import { themeMessages } from "@blueprint/shared/constants";
import CmsKit from "api/models/cmskitModel";
import Cms from "api/models/cmsModel";

/**
 * Seeds the page into the database if it doesn't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const InfoDataProtectionSeeder = async (): Promise<void> => {
  try {
    const urlTxt = "Impressum-und-Datenschutz";
    const checkExist = await Cms.findOne({ urlTxt: urlTxt, isDeleted: { $ne: 1 } });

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
      h1: "Impressum und Datenschutz",
      h3: "Impressum und Datenschutz",
      picture: null,
      pageType: 1,
      isHome: false,
    });

    await createData.save();

    const cmsId = createData._id;

    // Delete all existing kits for the new CMS page
    await CmsKit.deleteMany({ cmsId });

    const cmsKit = [
      { component: "H1", componentArr: null, componentObj: { title: "Impressum und Datenschutz" } },
      { component: "H3", componentArr: null, componentObj: { title: "Informationen zum Datenschutz und Betreiber." } },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: { title: "Custoya Verwaltungsgesellschaft mbH\nMatthiashofstr. 47-49\n52064 Aachen\nDeutschland" },
      },
      {
        component: "widget",
        componentArr: null,
        componentObj: {
          code: '<html>\n  <body>\n    <span style="color: #707070 !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important">\n      Email:\n    </span>\n    <a href="mailto:mail@custoya.com" style="color: #D91A32 !important; font-size: 18px !important; font-family: \'Inter Tight\', sans-serif; !important; text-decoration: none !important;">\n      mail@custoya.com\n    </a>\n  </body>\n</html>\n',
        },
      },
      { component: "spacer", componentArr: null, componentObj: { height: "25" } },
      { component: "H4", componentArr: null, componentObj: { title: "Haftung" } },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title:
            "Alle Texte und Inhalte auf unserer Webpräsenz wurden gründlich und gewissenhaft geprüft. Dennoch übernehmen wir keine Gewährleistung oder Garantie auf Richtigkeit, Vollständigkeit und Aktualität der Angaben. Links zu Webseiten von Dritten werden als reine Serviceleistung bzw. als Hinweis dargeboten. Für alle verlinkten Inhalte sind die Anbieter der jeweiligen Webpräsenzen selbst verantwortlich.",
        },
      },
      { component: "spacer", componentArr: null, componentObj: { height: "25" } },
      { component: "H4", componentArr: null, componentObj: { title: "Urheber- und Nutzungsrechte" } },
      {
        component: "bodyText",
        componentArr: null,
        componentObj: {
          title: "Die Urheber- und Nutzungsrechte an Inhalten, Bildern, Fotos oder anderen Dateien unserer Webpräsenz liegen ausschließlich bei uns.",
        },
      },
      { component: "spacer", componentArr: null, componentObj: { height: "50" } },
      { component: "H2", componentArr: null, componentObj: { title: "Datenschutz" } },
      { component: "H4", componentArr: null, componentObj: { title: "Blabla" } },
      { component: "bodyText", componentArr: null, componentObj: { title: "Blabla" } },
    ];

    if (cmsKit.length > 0) {
      await Promise.all(
        cmsKit.map(async (itemKit, i: number) => {
          const kitData = new CmsKit({
            cmsId: cmsId,
            componentName: itemKit.component,
            componentArr: JSON.stringify(itemKit.componentArr) || null,
            componentObj: JSON.stringify(itemKit.componentObj) || null,
            position: i + 1,
          });

          return kitData.save();
        })
      );
    }

    console.log("Information and data protection page created");
  } catch (error) {
    console.error("Error creating home page:", error);
    console.error(themeMessages.InternalServerError);
  }
};
