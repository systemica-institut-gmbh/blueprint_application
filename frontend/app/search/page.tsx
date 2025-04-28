"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import {
  CMSList,
  KitSearch,
  OptionType,
} from "@blueprint/shared/interfaces/cms/cmsInterface";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import Search from "@blueprint/frontend/components/search/search";
import { getAllByPageTypeService } from "services/cms/cmsService";
import { AuthLayout } from "components/layout/layout";
import { HeaderContext } from "context/header.context";

/**
 * SearchPage component provides a search interface with autocomplete functionality.
 *
 * @component
 * @returns {JSX.Element} JSX representation of the SearchPage component.
 */
const SearchPage: React.FC = () => {
  const [pageList, setPageList] = useState<CMSList[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchedData, setSearchedData] = useState<OptionType[]>([]);
  const router = useRouter();

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(
    HeaderContext
  ) || { state: {} };

  /* Fetches page list data when the input field is focused. */
  const handleFocus = async () => {
    try {
      const response = await getAllByPageTypeService({
        kit: 1,
        pageType: 2,
      });
      const responseData = response?.data?.data;
      if (response?.status === 200) {
        setPageList(responseData);
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
  };

  /* Handles the selection of an option from the autocomplete. */
  const handleSelect = (value: any | string | null) => {
    if (value && typeof value !== "string" && value.urlTxt) {
      setSearchTerm("");
      setSearchedData([]);

      if (HeaderDispatch) {
        HeaderDispatch({
          type: "HEADER",
          payload: { mobileMenu: false, isMobile: false },
        });
      }

      router.push(`/help/${value.urlTxt}`);
    }
  };

  /* Escapes special characters in a string for use in a regular expression. */
  const escapeRegExp = (string: string) =>
    string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  /* Searches the page list based on the search term and returns matched data. */
  const SearchedData = (
    pageList: CMSList[],
    searchVal: string
  ): OptionType[] => {
    const regex = new RegExp(`^${escapeRegExp(searchVal)}`, "i");

    return pageList
      .reduce((accumulator: OptionType[], item) => {
        // Helper function to match kit items
        const matchKitItem = (kitItem: KitSearch): string | undefined => {
          if (
            kitItem.componentObj?.title &&
            regex.test(kitItem.componentObj.title)
          ) {
            return kitItem.componentObj.title;
          }
          const foundItem = kitItem.componentArr?.find((listItem) =>
            regex.test(listItem.listItem)
          );
          return foundItem?.listItem;
        };

        // Find matched text in page item
        const matchedText =
          [item.page].find((text) => text && regex.test(text)) ||
          item.kit?.find((kitItem) => matchKitItem(kitItem));

        if (matchedText) {
          accumulator.push({ ...item, matchedText: matchedText as string });
        }

        return accumulator;
      }, [])
      .sort(
        (a, b) => (a.matchedText?.length || 0) - (b.matchedText?.length || 0)
      );
  };

  /**  Handles changes in the search input field.  Updates search term and searched data based on the input value. */
  const handleSearch = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    let searchVal = e.target.value || "";
    setSearchTerm(searchVal);
    let searchData = SearchedData(pageList, searchVal);
    setSearchedData(searchData);
  };

  return (
    <AuthLayout>
      <div className="flex items-center justify-center transition-opacity duration-500 opacity-1 animate-fade-in">
        <div className="w-full sm:w-[348px] px-[15px] sm:px-0">
          <Search
            isMobile={HeaderState?.isMobile || false}
            searchTerm={searchTerm}
            searchedData={searchedData}
            handleFocus={handleFocus}
            handleSelect={handleSelect}
            handleSearch={handleSearch}
          />
        </div>
      </div>
    </AuthLayout>
  );
};

export default SearchPage;
