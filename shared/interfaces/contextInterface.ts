import React, { ReactNode } from "react";
import {
  headerListProps,
  PageJsonItem,
  PageSettingValues,
} from "./cmsInterface";
import { SubMenuContent } from "./headerInterface";
import { UserAll } from "@blueprint/shared/interfaces/user/userInterface";
import { ICalDav } from "@blueprint/shared/interfaces/calDav/calDavInterface";
import { IExternalUser } from "@blueprint/shared/interfaces/user/externalUserInterface";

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
  kontaktPage?: { title: string; bodyTxt: string; email: string };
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
  isMobile?: boolean;
  mobileMenu?: boolean;
  subMenuContent?: SubMenuContent | null;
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

export interface SchedulingState {
  service?: ICalDav | null;
  user?: UserAll | null;
  client?: IExternalUser | null;
  slot?: { date: Date | null; startTime: string; endTime: string } | null;
  newOrExistUser?: boolean | null;
}
export interface SchedulingAction {
  type: string;
  payload?: SchedulingState;
}
export interface SchedulingContextType {
  state: SchedulingState;
  dispatch: React.Dispatch<SchedulingAction>;
}

export interface SchedulingProviderProps {
  children: ReactNode;
}
