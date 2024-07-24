import { Autocomplete, Paper, Typography } from "@mui/material";
import { themeColors } from "constants/colorCodes";
import { CMSList, KitSearch, OptionType } from "interfaces/cmsInterface";
import { useRouter } from "next/router";
import React, { useContext, useState } from "react";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { themeInputSizes } from "constants/inputSizes";
import axiosInstance from "utils/axiosInstance";
import { handleApiError } from "utils/apiHelpers";
import { AxiosError } from "axios";
import { HeaderContext } from "context/header.context";

/**
 * Search component provides a search interface with autocomplete suggestions.
 *
 * @returns {JSX.Element} The rendered search component.
 */
const Search: React.FC = () => {
  const router = useRouter();
  const [pageList, setPageList] = useState<CMSList[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [searchedData, setSearchedData] = useState<OptionType[]>([]);

  // Context for managing header state and dispatching actions
  const { state: HeaderState, dispatch: HeaderDispatch } = useContext(HeaderContext) || {
    state: {},
    dispatch: () => {},
  };

  /* Filters options based on the search term. */
  const filterOptions = (options: OptionType[]) => {
    if (searchTerm) {
      if (options?.length > 0) {
        const staticObject = { h1: "Ihr Suchergebnis" };
        const updatedOptions = [staticObject, ...options.slice(0, 3)];
        return updatedOptions;
      } else {
        return [
          {
            h1: "Leider konnten wir zu Ihrem Suchbegriff kein Ergebnis finden.",
          },
        ];
      }
    }
    return [];
  };

  /* Handles the selection of an option from the autocomplete. */
  const handleSelect = (value: OptionType | string | null) => {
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
  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    let searchVal = e?.target?.value || "";
    setSearchTerm(searchVal);
    let searchData = SearchedData(pageList, searchVal);
    setSearchedData(searchData);
  };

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

  /* Renders the option in the autocomplete dropdown. */
  const renderOption = (props: React.HTMLAttributes<HTMLLIElement>, option: OptionType) => {
    if (
      option.h1 === "Ihr Suchergebnis" ||
      option.h1 === "Beliebte Suchbegriffe" ||
      option.h1 === "Leider konnten wir zu Ihrem Suchbegriff kein Ergebnis finden."
    ) {
      return (
        <span
          key="popular-search"
          className={
            HeaderState?.isMobile ? `text-color707070 text-C32 font-bold interFonts leading-[38.72px]` : `text-color989898 font-normal text-sm interFonts`
          }
        >
          {option.h1}
        </span>
      );
    }
    return (
      <Typography
        {...props}
        tabIndex={0}
        role="option"
        onKeyDown={(event: React.KeyboardEvent<HTMLLIElement>) => {
          if (event.key === "Enter" && props.onSelect) {
            props.onSelect(event);
          }
        }}
        sx={{
          "ml": "-15px",
          "fontFamily": "Inter Tight",
          "pointerEvents": "auto",
          "color": themeColors?.color707070,
          "fontWeight": HeaderState?.isMobile ? 700 : 500,
          "fontSize": HeaderState?.isMobile ? 32 : 14,
          "&:hover": {
            backgroundColor: !HeaderState?.isMobile ? "transparent" : "unset",
          },
        }}
      >
        {option.matchedText}
      </Typography>
    );
  };

  /* Configures the input props for the autocomplete component. */
  const getInputProps = (params: any) => ({
    ...params.InputProps,
    endAdornment: HeaderState?.isMobile ? null : params.InputProps.endAdornment,
    startAdornment: HeaderState?.isMobile ? (
      params.InputProps.startAdornment
    ) : (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M6.34375 10.9375C8.88081 10.9375 10.9375 8.88081 10.9375 6.34375C10.9375 3.80669 8.88081 1.75 6.34375 1.75C3.80669 1.75 1.75 3.80669 1.75 6.34375C1.75 8.88081 3.80669 10.9375 6.34375 10.9375Z"
          stroke={themeColors?.color3C3C3C}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.59186 9.59221L12.2497 12.2501" stroke={themeColors?.color3C3C3C} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  });

  return (
    <>
      <div className="row w-full">
        <div className="col col-12">
          <Autocomplete
            open
            freeSolo
            disablePortal
            filterOptions={(options) => filterOptions(options)}
            renderOption={renderOption}
            PaperComponent={(props) => <Paper {...props} sx={{ marginTop: !HeaderState?.isMobile ? 0 : 2.5 }} />}
            id="search"
            options={searchedData || []}
            slotProps={{
              paper: {
                elevation: 0,
              },
            }}
            sx={{
              padding: 0,
              background: "transparent",
            }}
            getOptionLabel={(option) => {
              if (typeof option === "string") {
                return option;
              }
              return option.h1;
            }}
            onChange={(_, value) => handleSelect(value)}
            renderInput={(params) => (
              <TextInput
                {...params}
                label={!HeaderState?.isMobile ? "Suchbegriff" : ""}
                placeholder={HeaderState?.isMobile ? "Suchbegriff" : ""}
                fullWidth
                sx={
                  HeaderState?.isMobile
                    ? {
                        "& .MuiFilledInput-root": {
                          borderTopLeftRadius: 0,
                          borderTopRightRadius: 0,
                          paddingRight: "0px !important",
                          paddingTop: "0px !important",
                          paddingLeft: "0px !important",
                          borderBottom: "0px !important",
                          backgroundColor: "#fff !important",
                        },
                        "& .MuiOutlinedInput-root": {
                          paddingTop: "0px !important",
                          paddingLeft: "0px !important",
                        },
                        "& .MuiFilledInput-root:hover:not(.Mui-disabled, .Mui-error):before": {
                          borderBottom: 0,
                          backgroundColor: "#fff !important",
                        },
                        "& .MuiFilledInput-root::after": {
                          backgroundColor: "#fff !important",
                          borderBottom: "0px !important",
                        },
                        "& .MuiFilledInput-root::before": {
                          borderBottom: 0,
                          backgroundColor: "#fff !important",
                        },
                        "input": {
                          height: "70px",
                          fontSize: "32px !important",
                          fontWeight: 700,
                          fontFamily: "Inter Tight",
                          color: "#3C3C3C",
                          padding: "7px 0px !important",
                        },
                        "fieldset": {
                          border: "0px !important",
                        },
                      }
                    : {
                        "& .MuiAutocomplete-inputRoot": {
                          paddingTop: themeInputSizes?.InputStyle === 1 ? "16px !important" : undefined,
                          paddingLeft: themeInputSizes?.InputStyle === 1 ? "8px !important" : undefined,
                        },
                        "& .MuiFormLabel-root": {
                          ml: themeInputSizes?.InputStyle === 1 ? "0px !important" : "7px !important",
                        },
                      }
                }
                onFocus={handleFocus}
                onChange={handleSearch}
                InputProps={getInputProps(params)}
              />
            )}
          />
        </div>
      </div>
    </>
  );
};

export default Search;
