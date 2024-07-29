import { AuthContext } from "context/auth.context";
import { useRouter } from "next/router";
import { useContext, useEffect } from "react";

const Logout: React.FC = () => {
  const router = useRouter();

  const { dispatch: AuthDispatch } = useContext(AuthContext) || {
    dispatch: () => {},
  };

  useEffect(() => {
    const fetchData = async () => {
      AuthDispatch({
        type: "INITIAL_STATE",
      });

      localStorage.removeItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`);
      localStorage.removeItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`);
      router.replace("/");
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <></>;
};

export default Logout;
