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
