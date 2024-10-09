import { HeaderAction, HeaderContextType, HeaderProviderProps, HeaderState } from "@shared/interfaces/contextInterface";
import React, { createContext, useReducer } from "react";

/**
 * Creates a context for header-related state management.
 */
const HeaderContext = createContext<HeaderContextType | undefined>(undefined);
const { Provider } = HeaderContext;

/**
 * Initial state for the Header context.
 */
const initialState: HeaderState = {
  selectedMenu: 0,
  isMobile: false,
  mobileMenu: false,
  subMenuContent: null,
};

/**
 * Reducer function to handle header state changes.
 *
 * @param {HeaderState} state - The current state of the header.
 * @param {HeaderAction} action - The action to be processed.
 * @returns {HeaderState} The new state after applying the action.
 */
const headerReducer = (state: HeaderState, action: HeaderAction): HeaderState => {
  switch (action?.type) {
    case "HEADER":
      return {
        ...state,
        selectedMenu: action?.payload?.selectedMenu ?? state.selectedMenu,
        isMobile: action?.payload?.isMobile ?? state.isMobile,
        mobileMenu: action?.payload?.mobileMenu ?? state.mobileMenu,
        subMenuContent: action?.payload?.subMenuContent,
      };
    case "INITIAL_STATE":
      // Reset state to initial values
      return { ...initialState };
    default:
      // Return current state if action type is not recognized
      return state;
  }
};

/**
 * HeaderProvider component to provide header context to child components.
 *
 * @param {HeaderProviderProps} props - The props for the HeaderProvider component.
 * @param {React.ReactNode} props.children - Child components to be rendered within the provider.
 * @returns {JSX.Element} The HeaderProvider component wrapping its children.
 */
const HeaderProvider: React.FC<HeaderProviderProps> = ({ children }) => {
  // Initialize state and dispatch function using useReducer
  const [state, dispatch] = useReducer(headerReducer, initialState);

  // Provide the Header context to child components
  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { HeaderProvider, HeaderContext };
