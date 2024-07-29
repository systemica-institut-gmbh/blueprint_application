import { CMSAction, CMSContextType, CMSProviderProps, CMSState } from "@main/shared/interfaces/contextInterface";
import React, { createContext, useReducer } from "react";

const CMSContext = createContext<CMSContextType | undefined>(undefined);
const { Provider } = CMSContext;

const initialState: CMSState = {
  list: [],
  isPageSetOrKit: true, // true = page setting and false = kit
  pageSettings: {},
  pageJson: [],
  fileToBeDelete: [],
  elementModelOpen: false,
  elementModelContent: null,
  clickedEleIndex: 0,
  clickedArrEleIndex: 0,
  tempElement: {},
  headerList: [],
  kontaktPage: { title: "", bodyTxt: "" },
};

const cmsReducer = (state: CMSState, action: CMSAction): CMSState => {
  switch (action?.type) {
    case "GETALL":
      return {
        ...state,
        list: action?.payload?.list ?? state.list,
      };
    case "PAGE_SETTINGS":
      return {
        ...state,
        pageSettings: action?.payload?.pageSettings ?? state.pageSettings,
      };
    case "IS_PAGE_SET_OR_KIT":
      return {
        ...state,
        isPageSetOrKit: action?.payload?.isPageSetOrKit ?? state.isPageSetOrKit,
      };
    case "PAGE_JSON":
      return {
        ...state,
        pageJson: action?.payload?.pageJson ?? state.pageJson,
      };
    case "REMOVE_PAGE_DATA":
      return {
        ...state,
        isPageSetOrKit: initialState?.isPageSetOrKit,
        pageSettings: initialState?.pageSettings,
        pageJson: initialState?.pageJson,
        fileToBeDelete: initialState?.fileToBeDelete,
        elementModelOpen: initialState?.elementModelOpen,
        elementModelContent: initialState?.elementModelContent,
        clickedEleIndex: initialState?.clickedEleIndex,
        headerList: initialState?.headerList,
      };
    case "FILE_TO_BE_DELETE":
      return {
        ...state,
        fileToBeDelete: action?.payload?.fileToBeDelete ?? state.fileToBeDelete,
      };
    case "ELEMENT_MODEL":
      return {
        ...state,
        elementModelOpen: action?.payload?.elementModelOpen ?? state.elementModelOpen,
        elementModelContent: action?.payload?.elementModelContent ?? state.elementModelContent,
        clickedEleIndex: action?.payload?.clickedEleIndex ?? state.clickedEleIndex,
        clickedArrEleIndex: action?.payload?.clickedArrEleIndex ?? state.clickedArrEleIndex,
        tempElement: action?.payload?.tempElement ?? state.tempElement,
      };
    case "HEADER_LIST":
      return {
        ...state,
        headerList: action?.payload?.headerList ?? state.headerList,
      };
    case "KONTAKT_PAGE":
      return {
        ...state,
        kontaktPage: action?.payload?.kontaktPage ?? state.kontaktPage,
      };
    case "INITIAL_STATE":
      return { ...initialState };
    default:
      return state;
  }
};

const CMSProvider: React.FC<CMSProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(cmsReducer, initialState);

  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { CMSProvider, CMSContext };
