"use client";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "context/auth.context";

/**
 * Logout component that handles user logout functionality.
 *
 * This component clears the authentication state, removes user data from local storage,
 * and redirects the user to the homepage.
 *
 * @returns {JSX.Element} An empty element as this component only performs side effects.
 */
const Logout: React.FC = () => {
  const router = useRouter();
  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => { },
  };

  useEffect(() => {
    /**
     * Executes the logout process which includes clearing authentication state,
     * removing data from local storage, and redirecting to the homepage.
     *
     * @returns {Promise<void>} Resolves when logout is complete.
     */
    const fetchData = async () => {
      // Dispatch an action to reset authentication state
      AuthDispatch({
        type: "INITIAL_STATE",
      });

      // Remove authentication token and user data from local storage
      localStorage.removeItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);
      localStorage.removeItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`);

      // Redirect to the homepage
      router.replace("/");
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Render nothing as this component only handles side effects
  return <></>;
};

export default Logout;
