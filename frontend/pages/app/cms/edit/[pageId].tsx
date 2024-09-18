import React, { useContext, useEffect } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import Kit from "../kit";
import { CMSContext } from "context/cms.context";
import { KitItem, PageJsonItem, PageSettingValues } from "@shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { getByIdService } from "services/cms/cmsService";

/**
 * EditKit component for fetching and displaying CMS page data.
 *
 * @returns {JSX.Element} The rendered Kit component.
 */
const EditKit: React.FC = () => {
  const router = useRouter();
  const { pageId } = router.query;

  // Extract context state and dispatch function from CMSContext.
  const { state: CMSSate, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  /**
   * Fetches page data by ID and updates CMS context state.
   * Handles error responses with errorResponseApiHandler.
   */
  async function fetchData() {
    try {
      // Fetch page data using service function.
      const response = await getByIdService({ id: pageId });

      if (response?.status === 200) {
        const pageSettings = response?.data?.data as PageSettingValues;

        // Prepare data to set in CMS context.
        const setData = {
          indexPage: pageSettings?.indexPage || false,
          structuredData: pageSettings?.structuredData || null,
          metaTitle: pageSettings?.metaTitle || "",
          metaDesc: pageSettings?.metaDesc || "",
          metaKeywords: pageSettings?.metaKeywords || null,
          picture: pageSettings?.picture || "",
          page: pageSettings?.page?.trim() || "",
          urlTxt: pageSettings?.urlTxt || "",
          pageType: pageSettings?.pageType || "",
        };

        // Dispatch action to update page settings in context.
        CMSDispatch({
          type: "PAGE_SETTINGS",
          payload: { pageSettings: setData },
        });

        // Check if page JSON is already set; if not, process and set it.
        if (!CMSSate?.isPageSetOrKit) {
          let kit: PageJsonItem[] = [];

          if (Array.isArray(pageSettings?.kit)) {
            kit = pageSettings.kit.map(({ componentName, componentArr, componentObj }: KitItem) => ({
              component: componentName,
              componentArr: componentArr ? JSON.parse(componentArr) : null,
              componentObj: componentObj ? JSON.parse(componentObj) : null,
            }));
          }

          // Dispatch action to update page JSON in context.
          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: kit },
          });
        }
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  useEffect(() => {
    /* if (router.pathname === "/app/cms/edit/[pageId]") {
      CMSDispatch({
        type: "IS_PAGE_SET_OR_KIT",
        payload: { isPageSetOrKit: false },
      });
    } */
    // Fetch data when pageId changes.
    if (pageId) {
      fetchData();
    }
  }, [pageId, router]);

  // Render the Kit component.
  return <Kit />;
};

export default EditKit;
