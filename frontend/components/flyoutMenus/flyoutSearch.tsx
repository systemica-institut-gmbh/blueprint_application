import Search from "@blueprint/frontend/components/search/search";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";
import { useRouter } from "next/router";
import { useContext, useState } from "react";
import { handleApiError } from "utils/apiHelpers";
import axiosInstance from "utils/axiosInstance";
import { CMSList, KitSearch, OptionType } from "interfaces/cmsInterface";

const FlyoutSearch: React.FC<{
  setAuthandRedirects: (responseData: any) => void;
}> = ({ setAuthandRedirects }) => {
  const [pageList, setPageList] = useState<CMSList[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchedData, setSearchedData] = useState<OptionType[]>([]);
  const router = useRouter();

  // Context for managing header state and dispatching actions
  const { state: HeaderState } = useContext(HeaderContext) || { state: { isMobile: false } };

  /* Fetches page list data when the input field is focused. */
  const handleFocus = async () => {
    try {
      const response = await axiosInstance.post(`/cms/getAllByPageType`, {
        kit: 1,
        pageType: 2,
      });
      const responseData = response?.data?.data;
      if (response?.status === 200) {
        setPageList(responseData);
      }
    } catch (error) {
      handleApiError(error as AxiosError, router);
    }
  };

  /* Handles the selection of an option from the autocomplete. */
  const handleSelect = (value: any | string | null) => {
    if (value && typeof value !== "string" && value.urlTxt) {
      setSearchTerm("");
      setSearchedData([]);
      router.push(`/help/${value.urlTxt}`);
    }
  };

  /* Escapes special characters in a string for use in a regular expression. */
  const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  /* Searches the page list based on the search term and returns matched data. */
  const SearchedData = (pageList: CMSList[], searchVal: string): OptionType[] => {
    const regex = new RegExp(`^${escapeRegExp(searchVal)}`, "i");

    return pageList
      .reduce((accumulator: OptionType[], item) => {
        const matchKitItem = (kitItem: KitSearch): string | undefined => {
          if (kitItem.componentObj?.title && regex.test(kitItem.componentObj.title)) {
            return kitItem.componentObj.title;
          }
          const foundItem = kitItem.componentArr?.find((listItem) => regex.test(listItem.listItem));
          return foundItem?.listItem;
        };

        const matchedText = [item.h1, item.h3, item.displayText].find((text) => text && regex.test(text)) || item.kit?.find((kitItem) => matchKitItem(kitItem));

        if (matchedText) {
          accumulator.push({ ...item, matchedText: matchedText as string });
        }

        return accumulator;
      }, [])
      .sort((a, b) => (a.matchedText?.length || 0) - (b.matchedText?.length || 0));
  };

  /* Handles changes in the search input field. */
  const handleSearch: (event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => void = (e) => {
    let searchVal = e.target.value || "";
    setSearchTerm(searchVal);
    let searchData = SearchedData(pageList, searchVal);
    setSearchedData(searchData);
  };

  return (
    <Search
      isMobile={HeaderState?.isMobile || false}
      searchTerm={searchTerm}
      searchedData={searchedData}
      handleFocus={handleFocus}
      handleSelect={handleSelect}
      handleSearch={handleSearch}
    />
  );
};
export default FlyoutSearch;
