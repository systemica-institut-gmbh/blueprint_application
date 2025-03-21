"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { getCipherService, getDataByCipherService } from "@blueprint/frontend/services/externalUser/externalUserService";
import ExternalUserFormFields from "@blueprint/frontend/components/externalUserForm/externalUserForm";
import { themeMessages } from "@blueprint/shared/constants";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import { SchedulingContext } from "context/scheduling.context";

/**
 * ExternalUserForm component renders a user registration form that integrates with `react-hook-form`
 * for form state management and validation. The form includes fields for first name, last name, date of birth,
 * address, phone number, and a generated cipher. It uses `SingleDatePicker` for selecting the date of birth 
 * and interacts with an API to fetch a cipher based on user details.
 * 
 * @component
 * @returns {JSX.Element} JSX representation of the external user registration form.
 * 
 * @throws {Error} If the component is not wrapped in a `HookFormProvider`.
 */
const ExternalUserForm: React.FC = () => {
    try {
        const router = useRouter();

        // Extracting the user state from the scheduling context
        const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
            state: {},
            dispatch: () => { },
        };

        const [dob, setDOB] = useState<string | null>(null); // State to track Date of Birth
        const [existingUser, setExistingUser] = useState<IExternalUser | null | undefined>(schedulingState?.client) // State to store existing user data

        // Access form methods and state from HookFormProvider
        const {
            setValue,
            getValues,
            setError,
            clearErrors,
            formState: { errors },
        } = useFormContext();

        /**
         * Handles changes to the date of birth field.
         * @param {string | null} value - The selected date of birth value.
         */
        const handleDateChange = (value: string | null) => {
            const formattedDate = value || ""; // Ensure the value is always a string
            setDOB(formattedDate); // Update state only when a date is picked
            setValue("dob", formattedDate, { shouldValidate: true }); // Manually set the date value in the form
            handleBlur("dob", formattedDate); // Call handleBlur with the field name and value
        };

        /**
         * Handles the blur event for form fields, validating and fetching the cipher if all required fields are filled.
         * @param {string} name - The name of the form field.
         * @param {string} value - The value of the form field.
         */
        const handleBlur = async (name: string, value: string) => {
            try {
                // Retrieve form values based on the field that triggered the blur event
                const firstName = name === "firstName" ? value : getValues("firstName");
                const lastName = name === "lastName" ? value : getValues("lastName");
                const dobV = name === "dob" ? value : getValues("dob");

                // If required fields are filled, attempt to fetch the cipher
                if (firstName && lastName && dobV) {
                    const data = { firstName, lastName, dob: dobV, userId: schedulingState?.user?._id };
                    const response = await getCipherService(data);
                    setValue("cipher", response?.data?.data, { shouldValidate: true }); // Set the cipher value in the form
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle any errors
            }
        };

        /**
         * Checks if the provided cipher exists for the user on blur.
         * @param {React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>} e - The blur event.
         */
        const checkCipherExist = async (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            try {
                const value = e.target.value;
                // If the user is existing, check if the cipher exists
                if (schedulingState?.newOrExistUser === false && value && schedulingState?.user?._id) {
                    const payload = {
                        userId: schedulingState.user._id.toString(), // Convert ObjectId to string
                        cipher: value,
                    };

                    // Call the API to check for the cipher's existence
                    const response = await getDataByCipherService(payload);
                    if (response?.status === 200) {
                        const responseData = response.data.data;
                        if (!responseData?._id) {
                            setExistingUser(null)
                            setError("cipher", { type: "custom", message: themeMessages?.CipherNotExistCreateNew });
                        } else {
                            setExistingUser(responseData)
                            SchedulingDispatch({
                                type: "SCHEDULING_CLIENT",
                                payload: { client: responseData },
                            });
                            SchedulingDispatch({
                                type: "SCHEDULING_EXISTING_NEW_USER",
                                payload: { newOrExistUser: false },
                            });
                            clearErrors("cipher"); // Clear error if the cipher exists
                        }
                    }
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError, router); // Handle any errors
            }
        };

        useEffect(() => {
            const externalUserData = schedulingState.client;
            if (externalUserData?.cipher) {
                if (schedulingState?.newOrExistUser) {
                    setValue("email", externalUserData?.email, { shouldValidate: true });
                    setValue("firstName", externalUserData?.firstName, { shouldValidate: true });
                    setValue("lastName", externalUserData?.lastName, { shouldValidate: true });
                    setValue("tel", externalUserData?.tel, { shouldValidate: true });
                    setValue("streetHouseAddress", externalUserData?.streetHouseAddress, { shouldValidate: true });
                    setValue("postalCode", externalUserData?.postalCode, { shouldValidate: true });
                    setValue("place", externalUserData?.place, { shouldValidate: true });
                    setValue("country", externalUserData?.country, { shouldValidate: true });
                    const formattedDOB = externalUserData.dob instanceof Date
                        ? externalUserData.dob.toISOString() // Convert Date to ISO string
                        : externalUserData.dob; // If dob is already a string

                    setValue("dob", formattedDOB, { shouldValidate: true });
                    setDOB(formattedDOB);
                    handleBlur("dob", formattedDOB);
                } else {
                    setValue("cipher", externalUserData?.cipher, { shouldValidate: true });
                }
            }
        }, [])

        return (
            <>
                <ExternalUserFormFields
                    dob={dob}
                    onDateChange={handleDateChange}
                    handleBlur={handleBlur}
                    readOnlyCipher={schedulingState?.newOrExistUser || false}
                    showAllFields={schedulingState?.newOrExistUser || false}
                    onCipherBlur={checkCipherExist}
                />

                <div className="pt-8 grid grid-cols-12">
                    <div className="col-span-6 text-left">
                        <ButtonSecondary
                            type="button"
                            text="Zurück"
                            classes="w-28"
                            onClick={() => { router.push(`/scheduling/service/${schedulingState.service?._id}`) }}
                        />
                    </div>
                    <div className="col-span-6 text-right">
                        <ButtonPrimary
                            type="submit"
                            text="Bestätigen"
                            classes="w-28"
                            disabled={schedulingState.newOrExistUser === false ? (existingUser && getValues('cipher') && !errors?.cipher ? false : true) : false}
                        />
                    </div>
                </div>
            </>
        );
    } catch (error) {
        // Throw an error if the component is not wrapped in HookFormProvider
        throw new Error("Wrap this component with HookFormProvider");
    }
};

export default ExternalUserForm;