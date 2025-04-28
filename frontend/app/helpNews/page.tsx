"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AxiosError } from "axios";

import { CMSList } from "@blueprint/shared/interfaces/cms/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";
import { Layout } from "components/layout/layout";
import { getAllByPageTypeService } from "services/cms/cmsService";

/**
 * Defines the props for the HelpNews component.
 * The component fetches and displays a list of pages based on the current page type,
 * and provides navigation to detailed pages when a list item is clicked.
 */
const HelpNews: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [pageList, setPageList] = useState<CMSList[]>([]);
  const [pageType, setPageType] = useState<number | null>(null);

  /**
   * Determines the page type based on the current route.
   */
  useEffect(() => {
    const currentPath = pathname === "/aktuelles" ? 3 : 2;
    setPageType(currentPath);
  }, [pathname]);

  /**
   * Fetches data from the API based on the current page type.
   */
  useEffect(() => {
    if (pageType !== null) {
      const fetchData = async () => {
        try {
          const response = await getAllByPageTypeService({
            kit: 1,
            pageType,
          });
          const responseData = response?.data?.data;
          if (response?.status === 200) {
            setPageList(responseData);
          }
        } catch (error) {
          errorResponseApiHandler(error as AxiosError, router);
        }
      };

      fetchData();
    }
  }, [pageType, router]);

  return (
    <Layout>
      {pageType && (
        <>
          <H1
            text={pageType === 3 ? "Aktuelles" : "Hilfe"}
            className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-4"
          />
          <div className="h-6"></div>
          <H3
            text={
              pageType === 3
                ? "Willkommen bei unseren aktuellen Neuigkeiten. Hier finden Sie alles, was vwed bewegt."
                : "Willkommen bei unserer Hilfe. Hier finden Sie Antworten auf Ihre Fragen."
            }
            className="sm:w-1/2"
          />
          <div className="h-10"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageList?.length > 0 &&
              pageList.map((item, index) => (
                <div
                  key={item.page + index}
                  className="box-shadow-hover min-h-[133px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative cursor-pointer"
                  onClick={() =>
                    router.push(
                      `${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`
                    )
                  }
                >
                  <LinkBoxComp
                    data={{ title: item.page, bodyTxt: item.urlTxt }}
                  />
                </div>
              ))}
          </div>
        </>
      )}
    </Layout>
  );
};

export default HelpNews;
