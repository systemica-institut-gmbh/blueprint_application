import { ReactNode } from "react";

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
