import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { useContext, useEffect } from "react";
import jwt from "jsonwebtoken";
import { TokenPayload } from "@main/shared/interfaces/contextInterface";

/**
 * PrivateRoute component to protect routes based on user roles.
 *
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child components to render if the user is authorized.
 * @param {number[]} props.allowedRoles - Array of allowed role types for the route.
 *
 * @returns {JSX.Element} The rendered child components if authorized, otherwise redirects.
 */
const PrivateRoute: React.FC<{ children: React.ReactNode; allowedRoles: number[] }> = ({ children, allowedRoles }) => {
  const router = useRouter();
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };

  useEffect(() => {
    const { roleType } = AuthState?.roleData || {};

    if (roleType && !allowedRoles.includes(roleType)) {
      // Redirect to unauthorized page if user role is not allowed
      router.push("/app/logout");
    }
  }, [AuthState?.roleData?.roleType, allowedRoles, router]);

  useEffect(() => {
    const token = localStorage.getItem(`${process.env.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);

    if (!token) {
      router.push("/app/logout");
      return;
    }

    try {
      const decodedToken = jwt.decode(token) as TokenPayload;
      const expirationTime = decodedToken.exp * 1000; // Convert to milliseconds
      const currentTime = Date.now();

      if (currentTime > expirationTime) {
        // Token is expired, redirect to logout
        router.push("/app/logout");
      }
    } catch (error) {
      router.push("/app/logout");
    }
  }, [router]);

  return <>{children}</>;
};

export default PrivateRoute;
