import { ReactNode } from "react";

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

export interface TokenPayload {
  exp: number;
}
