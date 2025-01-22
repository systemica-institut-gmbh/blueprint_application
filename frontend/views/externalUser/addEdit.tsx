import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import dayjs from "dayjs";
import { getCipherService } from "services/externalUser/externalUserService";
import { AuthContext } from "context/auth.context";
import ExternalUserFormFields from "components/externalUserForm/externalUserForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";

/**
 * ExternalUserAddEditForm is a form component for adding or editing external user data.
 * 
 * This component handles both the creation and editing of external users. It uses form handling 
 * with HookForm and allows users to update their information (e.g., email, name, address, date of birth).
 * It also retrieves a cipher for the user based on their details if creating a new user.
 * 
 * @param {Object} props - The props for this component.
 * @param {IExternalUser | null} [props.userData] - The data of the external user to edit (optional).
 * @param {boolean} [props.isEdit=false] - Flag indicating if the form is in edit mode (optional).
 * @returns {JSX.Element} The rendered form component.
 */
const ExternalUserAddEditForm: React.FC<{ userData?: IExternalUser | null, isEdit?: boolean }> = ({ userData, isEdit = false }) => {
    try {
        const router = useRouter();
        const { state: AuthState } = useContext(AuthContext) || { state: { userData: null } };

        const [dob, setDOB] = useState<string | null>(null);
        const { setValue, getValues } = useFormContext();

        // Handles the change of the date of birth field.
        const handleDateChange = (value: string | null) => {
            const formattedDate = value || "";
            setDOB(formattedDate);
            setValue("dob", formattedDate, { shouldValidate: true });
            handleBlur("dob", formattedDate);
        };

        // Handles the blur event for the specified field and triggers the cipher fetch.
        const handleBlur = async (name: string, value: string) => {
            try {
                if (!isEdit) {
                    const firstName = name === "firstName" ? value : getValues("firstName");
                    const lastName = name === "lastName" ? value : getValues("lastName");
                    const dobV = name === "dob" ? value : getValues("dob");

                    // If first name, last name, and date of birth are provided, request the cipher
                    if (firstName && lastName && dobV) {
                        const data = {
                            firstName,
                            lastName,
                            dob: dobV,
                            userId: AuthState.userData._id
                        };
                        const response = await getCipherService(data);
                        setValue("cipher", response?.data?.data, { shouldValidate: true });
                    }
                }
            } catch (error) {
                // Handle errors that occur during the API call
                errorResponseApiHandler(error as AxiosError);
            }
        };

        // useEffect hook to populate form fields when the component is mounted or when userData changes.
        useEffect(() => {
            if (userData) {
                // Populate form with existing user data
                setValue("cipher", userData?.cipher, { shouldValidate: true });
                setValue("email", userData?.email, { shouldValidate: true });
                setValue("firstName", userData?.firstName, { shouldValidate: true });
                setValue("lastName", userData?.lastName, { shouldValidate: true });
                setValue("tel", userData?.tel, { shouldValidate: true });
                setValue("streetHouseAddress", userData?.streetHouseAddress, { shouldValidate: true });
                setValue("postalCode", userData?.postalCode, { shouldValidate: true });
                setValue("place", userData?.place, { shouldValidate: true });
                setValue("country", userData?.country, { shouldValidate: true });
                const formattedDOB = userData?.dob ? dayjs(userData?.dob).format("YYYY-MM-DD") : null
                if (formattedDOB) {
                    // Set formatted date of birth in the form and state
                    setValue("dob", formattedDOB, { shouldValidate: true });
                    setDOB(formattedDOB);
                    handleBlur("dob", formattedDOB);
                }
            }
        }, [userData])

        return (
            <>
                <ExternalUserFormFields
                    dob={dob}
                    onDateChange={handleDateChange}
                    handleBlur={handleBlur}
                    readOnlyCipher={true}
                    showAllFields={true}
                    isEdit={isEdit}
                />

                <div className="pt-8 grid grid-cols-12">
                    <div className="col-span-6 text-left">
                        <ButtonSecondary
                            type="button"
                            text="Zurück"
                            classes="w-28"
                            onClick={() => router.back()}
                        />
                    </div>
                    <div className="col-span-6 text-right">
                        <ButtonPrimary
                            type="submit"
                            text="Bestätigen"
                            classes="w-28"
                        />
                    </div>
                </div>
            </>
        );
    } catch (error) {
        throw new Error("Wrap this component with HookFormProvider");
    }
};

export default ExternalUserAddEditForm;