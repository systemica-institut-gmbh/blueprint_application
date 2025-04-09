"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import PersonalDetails from "./personalDetails";
import PracticalDetails from "./practicalDetails";
import AddressDetails from "./addressDetails";
import { updateUserNote } from "@blueprint/frontend/services/user/userService";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";
import { UserSettingValues } from "@blueprint/shared/interfaces/userInterface";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";


/**
 * `KontakDatenForm` component renders a form for updating user contact information and settings.
 * It includes sections for personal details, practical details, address details,
 * and provides options for updating payment method and logo.
 *
 * @param {Object} props - The component props.
 * @param {string} props.zahlungsmethode - The current payment method.
 * @param {React.Dispatch<React.SetStateAction<string>>} props.setZahlungsmethode - Function to update the payment method state.
 * @returns {JSX.Element} The rendered `KontakDatenForm` component with sections for updating user settings.
 */
const KontakDatenForm: React.FC<{
  zahlungsmethode: string;
  setZahlungsmethode: React.Dispatch<React.SetStateAction<string>>;
  creatorDetails?: UserSettingValues | null;
  noteAvailability?: boolean;
  setIsUpdateNote?: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({
  zahlungsmethode,
  setZahlungsmethode,
  creatorDetails,
  noteAvailability = false,
  setIsUpdateNote,
}) => {
    const router = useRouter();
    const [logoName, setLogoName] = useState<string>("");
    const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);
    const [note, setNote] = useState("");
    const [editNote, setEditNote] = useState<boolean>(false);
    const userNoteRef = useRef<HTMLDivElement | null>(null);

    const { state: AuthState } = useContext(AuthContext) || {
      state: { userData: null, roleData: null },
    };

    const userData = creatorDetails
      ? creatorDetails
      : (AuthState?.userData as UserSettingValues);

    const handleUserNote = async () => {
      try {
        await updateUserNote(userData?._id!, note);
        setIsUpdateNote?.((prev) => !prev);
      } catch (error) {
        console.log(error);
      }
    };

    // Handle outside click
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          userNoteRef.current &&
          !userNoteRef.current.contains(event.target as Node)
        ) {
          handleUserNote();
          setEditNote(false);
        }
      };

      // Add event listener for clicks
      document.addEventListener("mousedown", handleClickOutside);

      // Cleanup event listener on unmount
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [userNoteRef, handleUserNote]);

    const { setValue } = useFormContext();

    /**
     * Navigates back to the previous page.
     */
    const handleBack = () => {
      router.back();
    };

    /**
     * Initializes form values and component state based on the current user settings.
     * This includes updating form fields and state values for logo, payment method, and 2FA.
     */
    useEffect(() => {
      const fieldsToUpdate = {
        titel: userData.title,
        vorname: userData.firstName,
        nachname: userData.lastName,
        telefonnummer: userData.contactNumber,
        website: userData.website,
        berufsbezeichnung: userData.jobTitle,
        praxistitel: userData.practiceTitle,
        praxisbezeichnung: userData.practiceName,
        strasse_und_hausnummer: userData.streetAndHouseNumber,
        plz: userData.postcode,
        ort: userData.location,
        land: userData.country,
        zahlungsmethode: userData.zahlungsmethode,
        email: userData.email,
        tfaEnabled: userData.tfaEnabled,
        primärfarbe:
          userData?.primärfarbe && userData?.primärfarbe.startsWith("#")
            ? userData?.primärfarbe.substring(1)
            : userData.primärfarbe,
      };

      // Update form fields with user settings
      Object.entries(fieldsToUpdate).forEach(([field, value]) => {
        if (field in userData) {
          setValue(field as keyof typeof userData, value, {
            shouldValidate: true,
          });
        }
      });

      // Update payment method state
      if (
        userData?.zahlungsmethode !== undefined &&
        userData?.zahlungsmethode !== null
      ) {
        setZahlungsmethode && setZahlungsmethode(userData.zahlungsmethode ?? "");
      }

      // Update 2FA state
      if (userData?.tfaEnabled !== undefined && userData?.tfaEnabled !== null) {
        setTfaEnabled && setTfaEnabled(userData.tfaEnabled ?? false);
      }

      // Update logo name if available
      if (userData?.logo !== undefined && userData?.logo !== null) {
        if (typeof userData.logo === "string") {
          const [logoStr] = userData?.logo?.split(":");
          setLogoName(logoStr);
        }
      }
      setNote(userData?.note!);
    }, [userData, setValue]);

    const roleData = AuthState?.roleData;

    const getInitials = () => {
      return userData?.firstName && userData?.lastName
        ? (userData?.firstName?.charAt(0).toUpperCase() || "") +
        (userData?.lastName.charAt(0).toUpperCase() || "")
        : roleData?.roleName?.charAt(0)?.toUpperCase() || "";
    };

    return (
      <div
        className={`${noteAvailability ? `border border-colorD6D8DC p-4 ${themeInputSizes.InputStyle === 2 ? "rounded-[4px]" : ""}` : ""}`}
      >
        {/* Personal Details Section */}

        {noteAvailability && (
          <div
            className={`bg-[#FAFAFA] p-4 ${themeInputSizes.InputStyle === 2 ? "rounded-[4px]" : ""}`}
          >
            <div className="flex space-x-2">
              <div className="flex-shrink-0">
                <div className="flex justify-center items-center w-14 h-14 rounded-full bg-SecondaryHoverBtnColor">
                  <span
                    className={`text-colorD91A32 text-xl font-semibold interFonts`}
                  >
                    {getInitials()}
                  </span>
                </div>
              </div>
              <div className="flex flex-grow space-y-2 flex-col">
                <div className="flex justify-between">
                  <div className="text-color3C3C3C text-sm font-bold">
                    {userData?.firstName || userData?.lastName
                      ? `${userData?.firstName || ""} ${userData?.lastName || ""}`.trim()
                      : "No Name"}
                  </div>
                  <div className="text-color3C3C3C text-sm font-bold">
                    STICKY NOTE
                  </div>
                </div>
                {editNote ? (
                  <div ref={userNoteRef}>
                    <TextArea
                      autoFocus
                      className="bg-transparent placeholder:font-normal placeholder:text-color707070 placeholder:text-sm text-sm text-FilledInputInputLabelColor"
                      value={note}
                      rows={6}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder=""
                    />
                  </div>
                ) : (
                  <div className="text-sm min-h-32 text-FilledInputInputLabelColor">
                    <span onClick={() => setEditNote(true)}>
                      {note || " Write your note here.."}
                      <span
                        onClick={() => setEditNote(true)}
                        className="inline-flex ml-1 cursor-pointer translate-y-[2px] items-center"
                      >
                        <PencilIcon
                          color={themeColors.colorD91A32}
                          className="ml-1"
                        />
                      </span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <PersonalDetails />

        {/* Practical Details and Personalization Section */}
        <PracticalDetails logoName={logoName} setLogoName={setLogoName} />

        {/* Address Details Section */}
        <AddressDetails
          setZahlungsmethode={setZahlungsmethode}
          zahlungsmethode={zahlungsmethode}
        />

        {/* Footer with navigation buttons */}
        <div className="pt-8 grid grid-cols-12">
          <div className="col-span-6 text-left">
            <ButtonSecondary type="button" text="Zurück" onClick={handleBack} />
          </div>
          <div className="col-span-6 text-right">
            <ButtonPrimary type="submit" text="Bestätigen" />
          </div>
        </div>
      </div>
    );
  };

export default KontakDatenForm;
