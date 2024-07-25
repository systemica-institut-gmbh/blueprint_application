import { ReactNode } from "react";

export interface CMSAction {
  type: string;
  payload?: CMSState;
}

export interface CMSContextType {
  state: CMSState;
  dispatch: React.Dispatch<CMSAction>;
}

export interface CMSList {
  h1: string;
  h3?: string;
  pageType: number;
  urlTxt: string;
  _id?: string;
  isHome?: boolean;
  displayText: string;
  kit?: KitSearch[];
}

export interface OptionType {
  h1: string;
  matchedText?: string;
  urlTxt?: string;
  onSelect?: (option: OptionType) => void;
}

export interface KitSearch {
  componentName: string;
  componentArr: { [key: string]: any }[] | null;
  componentObj: { [key: string]: any } | null;
  position: number;
}

export interface CMSListSearch {
  _id?: string;
  h1: string;
  h3?: string;
  displayText?: string;
  orderOnHeader?: number;
  pageType?: number;
  kit?: KitSearch[];
  matchedText?: string | null;
}
export interface PageSettingValues {
  indexPage: string;
  structuredData: string | null;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[];
  h1: string;
  h3: string;
  metaPicture?: File[] | string | undefined;
  pageType: number | string;
  displayOnHeader?: boolean;
  displayText?: string | null;
  kit?: string;
  picture?: string;
  orderOnHeader?: number;
  isHome?: boolean;
}
export interface CMSRowDataItem {
  title?: string;
  bodyTxt?: string;
  link?: string;
  linkName?: string;
  linkUrl?: string;
  file?: string;
  fileName?: string;
  tagLineTitle?: string;
  tagLineBody?: string;
  tagLineVorname?: string;
  tagLineFirma?: string;
  listItem?: string;
}

export interface ComponentObject {
  title?: string;
  file?: string;
  email?: string;
  linkName?: string;
  linkUrl?: string;
  fileName?: string;
  tagLineHeader?: string;
  tagLineHeaderBody?: string;
  contactVorname?: string;
  contactBodyTxt?: string;
  contactNumber?: string;
  contactForm?: string;
  pictureAltTxt?: string;
  pictureSubTxt?: string;
  tableData?: any;
  code?: any;
  height?: number | null;
}

export interface PageJsonItem {
  component: string;
  componentObj?: ComponentObject | undefined;
  componentArr?: CMSRowDataItem[] | undefined;
  file?: string;
  fileName?: string;
}

export interface headerListProps {
  pageType: number;
  urlTxt: string;
  displayText: string;
  orderOnHeader: number;
}

export interface CMSState {
  list?: [];
  isPageSetOrKit?: boolean | null;
  pageSettings?: PageSettingValues | {};
  pageJson?: PageJsonItem[];
  fileToBeDelete?: { fileName: string; componentName: string }[];
  elementModelOpen?: boolean;
  elementModelContent?: ReactNode;
  clickedEleIndex?: number | null;
  clickedArrEleIndex?: number | null;
  tempElement?: object | null;
  headerList?: headerListProps[] | null;
  kontaktPage?: { title: string; bodyTxt: string };
}

export interface CMSProviderProps {
  children: ReactNode;
}
