import PrivateRoute from "components/privateRoute/privateRoute";
import { AdminLayout } from "components/layout/layout";
import Breadcrumbs from "components/breadCrumbs/breadCrumbs";
import { themeColors } from "constants/colorCodes";
import { useRouter } from "next/router";

/**
 * `UserSettings` component provides a user interface for managing user settings.
 * It displays options for managing contact data and security settings,
 * and is protected by authentication and authorization.
 *
 * @component
 * @returns {JSX.Element} The rendered `UserSettings` component with navigation and settings options.
 */
const UserSettings = () => {
  const router = useRouter();

  return (
    <PrivateRoute allowedRoles={[1, 2, 3] /* Super user, Admin, and User can access */}>
      <AdminLayout>
        <Breadcrumbs breadcrumbs={[{ href: "", text: "Kontoeinstellungen" }]} />
        {/* Title for the settings page */}
        <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
          <p className={`font-bold xs:text-2xl sm:text-4xl text-color0E0E0E interFonts w-full`}>Kontoeinstellungen</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            className={`box-shadow-hover min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative cursor-pointer`}
            onClick={() => {
              router.push("/app/user-settings/kontakdaten");
            }}
          >
            <div>
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 20C20.4183 20 24 16.4183 24 12C24 7.58172 20.4183 4 16 4C11.5817 4 8 7.58172 8 12C8 16.4183 11.5817 20 16 20Z"
                  stroke={themeColors?.color3C3C3C}
                  strokeWidth="2"
                  strokeMiterlimit="10"
                />
                <path
                  d="M3.87354 26.9988C5.10299 24.8708 6.8708 23.1037 8.99939 21.8752C11.128 20.6467 13.5424 20 16.0001 20C18.4577 20 20.8721 20.6468 23.0007 21.8754C25.1292 23.1039 26.897 24.871 28.1264 26.9991"
                  stroke={themeColors?.color3C3C3C}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-lg text-color0E0E0E pt-3">Kontakdaten</p>
              <p className="text-sm text-color707070 pt-4">Sind Ihre persönlichen Daten noch aktuell?</p>
              <p className="flex items-center text-sm text-colorD91A32 pt-2">
                <span>Daten bearbeiten</span>
                <span className="pl-2 cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 16H27" stroke={themeColors.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18 7L27 16L18 25" stroke={themeColors.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </p>
            </div>
          </div>

          <div
            className={`box-shadow-hover min-h-[197px] h-auto border-[1px] bg-white border-AddMoreBtnBorder p-4 relative cursor-pointer`}
            onClick={() => {
              router.push("/app/user-settings/security");
            }}
          >
            <div>
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M25.999 11H5.99902C5.44674 11 4.99902 11.4477 4.99902 12V26C4.99902 26.5523 5.44674 27 5.99902 27H25.999C26.5513 27 26.999 26.5523 26.999 26V12C26.999 11.4477 26.5513 11 25.999 11Z"
                  stroke={themeColors.color3C3C3C}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11.499 11V6.5C11.499 5.30653 11.9731 4.16193 12.817 3.31802C13.661 2.47411 14.8055 2 15.999 2C17.1925 2 18.3371 2.47411 19.181 3.31802C20.0249 4.16193 20.499 5.30653 20.499 6.5V11"
                  stroke={themeColors.color3C3C3C}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <p className="text-lg text-color0E0E0E pt-3">Login & Sicherheit</p>
              <p className="text-sm text-color707070 pt-4">Möchten Sie Ihr Passwort oder die Sicherheitsstufen beim Log-in ändern?</p>
              <p className="flex items-center text-sm text-colorD91A32 pt-2">
                <span>Log-in ändern</span>
                <span className="pl-2 cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 16H27" stroke={themeColors.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18 7L27 16L18 25" stroke={themeColors.colorD91A32} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </p>
            </div>
          </div>
        </div>
      </AdminLayout>
    </PrivateRoute>
  );
};

export default UserSettings;
