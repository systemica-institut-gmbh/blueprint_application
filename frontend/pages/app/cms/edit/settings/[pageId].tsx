import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import Kit from "../../kit";
import { CMSContext } from "context/cms.context";
import { PageSettingValues } from "@main/shared/interfaces/cmsInterface";
import axiosInstance from "utils/axiosInstance";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";

const EditKit: React.FC = () => {
  const router = useRouter();
  const { pageId } = router.query;

  const { dispatch: CMSDispatch } = useContext(CMSContext) || {
    dispatch: () => {},
  };

  async function fetchData() {
    try {
      const response = await axiosInstance.post(`/cms/getById`, {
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

        CMSDispatch({
          type: "IS_PAGE_SET_OR_KIT",
          payload: { isPageSetOrKit: true },
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  }

  useEffect(() => {
    CMSDispatch({
      type: "IS_PAGE_SET_OR_KIT",
      payload: { isPageSetOrKit: true },
    });
    if (pageId) {
      fetchData();
    }
  }, [CMSDispatch, pageId, router]);

  return <Kit />;
};

export default EditKit;
