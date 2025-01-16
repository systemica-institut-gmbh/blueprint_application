import { AuthAction, AuthContextType, AuthProviderProps, AuthState } from "@shared/interfaces/contextInterface";
import React, { createContext, useReducer, useEffect } from "react";
import logger from "@blueprint/shared/utils/logger";

/**
 * Creates an authentication context to be used throughout the application.
 */
const AuthContext = createContext<AuthContextType>({} as AuthContextType);
const { Provider } = AuthContext;

/**
 * Initial state for the authentication context.
 */
const initialState: AuthState = {
  isLoggedin: false,
  userData: {},
  roleData: {},
};

/**
 * Reducer function to handle authentication state changes.
 *
 * @param {AuthState} state - The current state.
 * @param {AuthAction} action - The action to be processed.
 * @returns {AuthState} The new state after applying the action.
 */
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action?.type) {
    case "LOGIN":
      return {
        ...state,
        isLoggedin: action?.payload?.isLoggedin ?? state.isLoggedin,
        userData: action?.payload?.userData ?? state.userData,
        roleData: action?.payload?.roleData ?? state.roleData,
      };
    case "INITIAL_STATE":
      return { ...initialState };
    default:
      return state;
  }
};

/**
 * AuthProvider component to provide authentication context to child components.
 *
 * @param {AuthProviderProps} props - The props for the AuthProvider component.
 * @param {React.ReactNode} props.children - Child components to be rendered within the provider.
 * @returns {JSX.Element} The AuthProvider component wrapping its children.
 */
const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  // Initialize state and dispatch function using useReducer
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check if a token exists in localStorage
    const token = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);
    if (token) {
      // Retrieve and parse user data from localStorage
      const userDataString = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`);
      try {
        const userData = JSON.parse(userDataString as string);
        // Dispatch login action with user data and role
        dispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: userData,
            roleData: userData?.roleId,
          },
        });
      } catch (error) {
        // Handle JSON parsing error
        logger.error("Failed to parse user data:", error);
      }
    }
  }, []); // Empty dependency array to run effect only on component mount

  // Provide the authentication context to child components
  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { AuthProvider, AuthContext };
