"use client";

import React, { useCallback, useContext, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { AxiosError } from "axios";
import {
  KitItem,
  PageJsonItem,
  PageSettingValues,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { urlToFile } from "@blueprint/shared/utils/file/urlToFile";
import Kit from "views/cms/kit";
import { CMSContext } from "context/cms.context";
import { getByIdService } from "services/cms/cmsService";

/**
 * EditKit component for fetching and displaying CMS page data.
 *
 * @returns {JSX.Element} The rendered Kit component.
 */
const EditKit: React.FC = () => {
  const router = useRouter();
  const { pageId } = useParams();

  // Extract context state and dispatch function from CMSContext.
  const { state: CMSSate, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  /**
   * Fetches page data by ID and updates CMS context state.
   * Handles error responses with errorResponseApiHandler.
   */
  const fetchData = useCallback(async () => {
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
            kit = await Promise.all(
              pageSettings.kit.map(
                async ({
                  componentName,
                  componentArr,
                  componentObj,
                }: KitItem) => {
                  let newValueForFileBlob;
                  let componentObjParsed = componentObj
                    ? JSON.parse(componentObj)
                    : null;

                  // Logic to set newValueForFileBlob based on component
                  if (componentName === "picture") {
                    const fileName = componentObjParsed?.file;
                    const imageUrl = `/components/picture/${componentObjParsed?.file}`;

                    // Await the URL-to-file conversion
                    newValueForFileBlob = await urlToFile(imageUrl, fileName);
                  }

                  return {
                    component: componentName,
                    componentArr: componentArr
                      ? JSON.parse(componentArr)
                      : null,
                    componentObj: componentObj
                      ? {
                          ...componentObjParsed,
                          // Conditionally replace 'fileBlob' if component is 'picture'
                          ...(componentName === "picture" && {
                            fileBlob: newValueForFileBlob,
                          }),
                        }
                      : null,
                  };
                }
              )
            );

            // Dispatch action to update page JSON in context.
            CMSDispatch({
              type: "PAGE_JSON",
              payload: { pageJson: kit },
            });
          }
        }
      }
    } catch (error) {
      // Handle any errors with the errorResponseApiHandler.
      errorResponseApiHandler(error as AxiosError, router);
    }
  }, []);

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
