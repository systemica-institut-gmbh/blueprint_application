export interface CMSList {
  h1: string;
  h3?: string;
  pageType: number;
  urlTxt: string;
  _id?: string;
  kit?: KitSearch[];
}

export interface UpdateSettingsParams {
  baseUrl?: string;
  id?: string;
  urlTxt: string;
  picture: string;
  indexPage: boolean;
  structuredData?: string | null;
  metaTitle?: string;
  metaDesc?: string;
  metaKeywords?: string[];
  h1?: string;
  h3?: string;
  pageType: number;
  cmsKit?: PageJsonItem[];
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
  kit?: string;
  picture?: string;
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
}

export interface DeleteElementProps {
  item?: PageJsonItem | null;
  index?: number | null;
  itemIndex?: number | null;
  className?: string;
}

export interface fileToBeDeleteItem {
  fileName: string;
  componentName: string;
}

export interface ModelProps {
  item?: PageJsonItem | null;
  index?: number | null;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface LinkBoxProps {
  item?: PageJsonItem;
  index?: number;
  isEdit?: boolean;
  addElement?: (index: number, value: number) => void;
  closeModel?: () => void;
}

export interface MultiContactBoxProps {
  item?: PageJsonItem;
  index?: number;
  isEdit?: boolean;
  addElement?: (index: number, value: number) => void;
  closeModel?: () => void;
}

export interface BannerBoxProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  addElement?: (index: number, value: number) => void;
}

export interface ContactProps {
  item?: PageJsonItem | null;
  index?: number | null;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface ContactFormValues {
  anrede: string;
  titel: string | null | undefined;
  vorname: string;
  nachname: string;
  email: string;
  anlage: File[];
  nachricht: string;
}

export interface LinkTagProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface DownloadBoxProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
}

export interface CredentialBoxProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  addElement?: (index: number, value: number) => void;
}

export interface ContactBoxProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
}

export interface PictureProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface ListProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  addElement?: (index: number, value: number) => void;
}

export interface SpacerProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface WidgetProps {
  item: PageJsonItem;
  index: number;
  isEdit?: boolean;
  closeModel?: () => void;
}

export interface CMSQuery {
  isDeleted: number;
  createdBy?: string | string[] | undefined;
  $or?: { [key: string]: { $regex: string; $options: string } }[];
}

export interface CmsData {
  _id: string;
  indexPage: boolean;
  structuredData: string;
  metaTitle: string;
  metaDesc: string;
  metaKeywords: string[];
  h1: string;
  h3: string;
  picture: string;
  pageType: number;
}

export interface KitItem {
  componentName: string;
  componentArr: string | null;
  componentObj: string | null;
  position: number;
}
