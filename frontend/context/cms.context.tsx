"use client";

import React, { createContext, useReducer } from "react";
import { CMSAction, CMSContextType, CMSProviderProps, CMSState } from "@blueprint/shared/interfaces/contextInterface";

/**
 * Creates a CMS context to be used throughout the application.
 */
const CMSContext = createContext<CMSContextType>({} as CMSContextType);
const { Provider } = CMSContext;

/**
 * Initial state for the CMS context.
 */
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
  kontaktPage: { title: "", bodyTxt: "", email: "" },
};

/**
 * Reducer function to handle CMS state changes.
 *
 * @param {CMSState} state - The current state.
 * @param {CMSAction} action - The action to be processed.
 * @returns {CMSState} The new state after applying the action.
 */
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
      // Reset state to initial state values for page-related data
      return {
        ...state,
        isPageSetOrKit: initialState.isPageSetOrKit,
        pageSettings: initialState.pageSettings,
        pageJson: initialState.pageJson,
        fileToBeDelete: initialState.fileToBeDelete,
        elementModelOpen: initialState.elementModelOpen,
        elementModelContent: initialState.elementModelContent,
        clickedEleIndex: initialState.clickedEleIndex,
        headerList: initialState.headerList,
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
      // Reset state to initial values
      return { ...initialState };
    default:
      return state;
  }
};

/**
 * CMSProvider component to provide CMS context to child components.
 *
 * @param {CMSProviderProps} props - The props for the CMSProvider component.
 * @param {React.ReactNode} props.children - Child components to be rendered within the provider.
 * @returns {JSX.Element} The CMSProvider component wrapping its children.
 */
const CMSProvider: React.FC<CMSProviderProps> = ({ children }) => {
  // Initialize state and dispatch function using useReducer
  const [state, dispatch] = useReducer(cmsReducer, initialState);

  // Provide the CMS context to child components
  return <Provider value={{ state, dispatch }}><>{children}</></Provider>;
};

export { CMSProvider, CMSContext };
