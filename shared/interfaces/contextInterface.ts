import { ReactNode } from "react";
import { headerListProps, PageJsonItem, PageSettingValues } from "./cmsInterface";

export interface AuthState {
  isLoggedin: boolean;
  userData: { [key: string]: any };
  roleData: { [key: string]: any };
}
export interface AuthAction {
  type: string;
  payload?: AuthState;
}
export interface AuthContextType {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
}

export interface AuthProviderProps {
  children: ReactNode;
}

export interface OTP {
  num1: number | null;
  num2: number | null;
  num3: number | null;
  num4: number | null;
  num5: number | null;
  num6: number | null;
}

export type OTPNumKey = "num1" | "num2" | "num3" | "num4" | "num5" | "num6";

export interface TokenPayload {
  exp: number;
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

export interface CMSAction {
  type: string;
  payload?: CMSState;
}

export interface CMSContextType {
  state: CMSState;
  dispatch: React.Dispatch<CMSAction>;
}

export interface HeaderState {
  selectedMenu?: number;
  isMobile?: boolean;
  mobileMenu?: boolean;
}
export interface HeaderAction {
  type: string;
  payload?: HeaderState;
}
export interface HeaderContextType {
  state: HeaderState;
  dispatch: React.Dispatch<HeaderAction>;
}

export interface HeaderProviderProps {
  children: ReactNode;
}
