"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import jwt from "jsonwebtoken";
import { TokenPayload } from "@blueprint/shared/interfaces/contextInterface";
import { AuthContext } from "context/auth.context";

/**
 * PrivateRoute component to protect routes based on user roles.
 *
 * Redirects unauthorized users to the logout page and checks token validity.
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

    // Check if the user role is allowed
    if (roleType && !allowedRoles.includes(roleType)) {
      // Redirect to unauthorized page if user role is not allowed
      router.push("/logout");
    }
  }, [AuthState?.roleData?.roleType, allowedRoles, router]);

  useEffect(() => {
    const token = localStorage.getItem(`${process.env.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);

    // If no token, redirect to logout
    if (!token) {
      router.push("/logout");
      return;
    }

    try {
      // Decode and verify token
      const decodedToken = jwt.decode(token) as TokenPayload;
      const expirationTime = decodedToken.exp * 1000; // Convert expiration time to milliseconds
      const currentTime = Date.now();

      if (currentTime > expirationTime) {
        // Token is expired, redirect to logout
        router.push("/logout");
      }
    } catch (error) {
      // Token is invalid, redirect to logout
      router.push("/logout");
    }
  }, [router]);

  return <>{children}</>;
};

export default PrivateRoute;
