import { HeaderAction, HeaderContextType, HeaderProviderProps, HeaderState } from "@main/shared/interfaces/contextInterface";
import React, { createContext, useReducer } from "react";

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);
const { Provider } = HeaderContext;

const initialState: HeaderState = {
  selectedMenu: 0,
  isMobile: false,
  mobileMenu: false,
};

const headerReducer = (state: HeaderState, action: HeaderAction): HeaderState => {
  switch (action?.type) {
    case "HEADER":
      return {
        ...state,
        selectedMenu: action?.payload?.selectedMenu ?? state.selectedMenu,
        isMobile: action?.payload?.isMobile ?? state.isMobile,
        mobileMenu: action?.payload?.mobileMenu ?? state.mobileMenu,
      };
    case "INITIAL_STATE":
      return { ...initialState };
    default:
      return state;
  }
};

const HeaderProvider: React.FC<HeaderProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(headerReducer, initialState);

  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { HeaderProvider, HeaderContext };
