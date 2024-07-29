import { AuthAction, AuthContextType, AuthProviderProps, AuthState } from "@main/shared/interfaces/contextInterface";
import React, { createContext, useReducer, useEffect } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const { Provider } = AuthContext;

const initialState: AuthState = {
  isLoggedin: false,
  userData: {},
  roleData: {},
};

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

const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const isLoggedin = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);
    if (isLoggedin) {
      const userDataString = localStorage.getItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`);
      const userData = JSON.parse(userDataString as string);
      dispatch({
        type: "LOGIN",
        payload: {
          isLoggedin: true,
          userData: userData,
          roleData: userData?.roleId,
        },
      });
    }
  }, []);

  return <Provider value={{ state, dispatch }}>{children}</Provider>;
};

export { AuthProvider, AuthContext };
