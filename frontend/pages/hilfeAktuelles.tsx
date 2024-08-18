import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { CMSList } from "@shared/interfaces/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import H1 from "@blueprint/frontend/components/h1/h1";
import H4 from "@blueprint/frontend/components/h4/h4";
import { getAllByPageTypeService } from "services/cms/cmsService";
import { Layout } from "components/layout/layout";
import LinkBoxComp from "@blueprint/frontend/components/linkBox/linkBox";

const HilfeAktuelles: React.FC = () => {
  const router = useRouter();
  const [pageList, setPageList] = useState<CMSList[]>([]);
  const [pageType, setPageType] = useState<number | null>(null);

  useEffect(() => {
    const currentPath = router.asPath === "/aktuelles" ? 3 : 2;
    setPageType(currentPath);
  }, [router.asPath]);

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
          <H1 text={pageType === 3 ? "Aktuelles" : "Hilfe"} className="xs:w-full sm:w-full md:w-full lg:w-1/3 xl:w-1/4 pb-4" />
          <H4
            text={
              pageType === 3
                ? "Willkommen bei unseren aktuellen Neuigkeiten. Hier finden Sie alles, was vwed bewegt."
                : "Willkommen bei unserer Hilfe. Hier finden Sie Antworten auf Ihre Fragen."
            }
            className="sm:w-1/2 text-color707070"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10 pb-10">
            {pageList?.length > 0 &&
              pageList?.map((item, index) => (
                <div
                  key={item.h1 + index}
                  className="box-shadow-hover min-h-[133px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative cursor-pointer"
                  onClick={() => router.push(`${item.pageType === 2 ? "/help" : item.pageType === 3 ? "/blog" : "/n"}/${item?.urlTxt}`)}
                >
                  <LinkBoxComp data={{ title: item.h1, bodyTxt: item.h3 }} />
                </div>
              ))}
          </div>
        </>
      )}
    </Layout>
  );
};

export default HilfeAktuelles;
