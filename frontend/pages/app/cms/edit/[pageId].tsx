import React, { useContext, useEffect } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import Kit from "../kit";
import { CMSContext } from "context/cms.context";
import { KitItem, PageJsonItem, PageSettingValues } from "@main/shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { getByIdService } from "services/cms/cmsService";

const EditKit: React.FC = () => {
  const router = useRouter();
  const { pageId } = router.query;

  const { state: CMSSate, dispatch: CMSDispatch } = useContext(CMSContext) || {
    state: {},
    dispatch: () => {},
  };

  async function fetchData() {
    try {
      const response = await getByIdService({
        id: pageId,
      });
      if (response?.status === 200) {
        const pageSettings = response?.data?.data as PageSettingValues;

        const setData = {
          indexPage: pageSettings?.indexPage,
          structuredData: pageSettings?.structuredData || null,
          metaTitle: pageSettings?.metaTitle || "",
          metaDesc: pageSettings?.metaDesc || "",
          metaKeywords: pageSettings?.metaKeywords || "",
          picture: pageSettings?.picture || "",
          h1: pageSettings?.h1?.trim(),
          h3: pageSettings?.h3 || "",
          pageType: pageSettings?.pageType || "",
        };

        CMSDispatch({
          type: "PAGE_SETTINGS",
          payload: { pageSettings: setData },
        });

        if (!CMSSate?.isPageSetOrKit) {
          let kit: Array<PageJsonItem> = [];

          if (Array.isArray(pageSettings?.kit)) {
            kit = pageSettings.kit.map(({ componentName, componentArr, componentObj }: KitItem) => {
              return {
                component: componentName,
                componentArr: (componentArr && JSON.parse(componentArr)) || null,
                componentObj: (componentObj && JSON.parse(componentObj)) || null,
              };
            });
          }

          CMSDispatch({
            type: "PAGE_JSON",
            payload: { pageJson: kit },
          });
        }
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  useEffect(() => {
    if (pageId) {
      fetchData();
    }
  }, [CMSDispatch, pageId, router]);

  return <Kit />;
};

export default EditKit;
