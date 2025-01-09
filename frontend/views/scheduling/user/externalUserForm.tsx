import { useContext, useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { getCipherService, getDataByCipherService } from "services/externalUser/externalUserService";
import { SchedulingContext } from "context/scheduling.context";
import { themeMessages } from "@shared/constants";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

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
const ExternalUserForm: React.FC<{ newOrExistUser: string | string[] | undefined }> = ({ newOrExistUser }) => {
    try {
        const router = useRouter();

        // Extracting the user state from the scheduling context
        const { state: schedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
            state: {},
            dispatch: () => { },
        };

        const [dob, setDOB] = useState<string | null>(null);

        // Access form methods and state from HookFormProvider
        const {
            register,
            setValue,
            getValues,
            setError,
            clearErrors,
            formState: { errors },
        } = useFormContext();

        // Handles changes to the date of birth field.
        const handleDateChange = (value: string | null) => {
            const formattedDate = value || ""; // Ensure the value is always a string
            setDOB(formattedDate); // Update state only when a date is picked
            setValue("dob", formattedDate, { shouldValidate: true }); // Manually set the date value in the form
            handleBlur("dob", formattedDate); // Call handleBlur with the field name and value
        };

        // Handles the blur event for form fields, validating and fetching the cipher if all required fields are filled.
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
                errorResponseApiHandler(error as AxiosError); // Handle any errors
            }
        };

        // Checks if the provided cipher exists for the user on blur.
        const checkCipherExist = async (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            try {
                const value = e.target.value;
                // If the user is existing, check if the cipher exists
                if (newOrExistUser === "1" && value && schedulingState?.user?._id) {
                    const payload = {
                        userId: schedulingState.user._id.toString(), // Convert ObjectId to string
                        cipher: value,
                    };

                    // Call the API to check for the cipher's existence
                    const response = await getDataByCipherService(payload);
                    if (response?.status === 200) {
                        const responseData = response.data.data;
                        if (!responseData?._id) {
                            setError("cipher", { type: "custom", message: themeMessages?.CipherNotExistCreateNew });
                        } else {
                            SchedulingDispatch({
                                type: "SCHEDULING_CLIENT",
                                payload: { client: responseData },
                            });
                            clearErrors("cipher"); // Clear error if the cipher exists
                        }
                    }
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError); // Handle any errors
            }
        };

        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Cipher input field */}
                    <div className="col-span-1">
                        <TextInput
                            label="Chiffre"
                            fullWidth
                            register={register("cipher")}
                            error={!!errors.cipher}
                            errorMessage={typeof errors.cipher?.message === "string" ? errors.cipher.message : undefined}
                            InputProps={{ readOnly: newOrExistUser === "2" ? true : false }}
                            InputLabelProps={{
                                shrink: getValues("cipher") ? true : undefined,
                            }}
                            onBlur={checkCipherExist} // Check cipher on blur
                        />
                    </div>

                    {newOrExistUser === "2" && (
                        <>
                            {/* Email input */}
                            <TextInput
                                label="Email"
                                fullWidth
                                register={register("email", {
                                    required: themeMessages.RequiredField,
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: themeMessages.EmailValidation,
                                    },
                                })}
                                error={!!errors.email}
                                errorMessage={errors?.email?.message as string}
                            />

                            {/* First name input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Vorname"
                                    fullWidth
                                    register={register("firstName", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.firstName}
                                    errorMessage={errors?.firstName?.message as string}
                                    onBlur={(e) => handleBlur("firstName", e.target.value)}
                                />
                            </div>

                            {/* Last name input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Nachname"
                                    fullWidth
                                    register={register("lastName", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.lastName}
                                    errorMessage={errors?.lastName?.message as string}
                                    onBlur={(e) => handleBlur("lastName", e.target.value)}
                                />
                            </div>

                            {/* Date of birth picker */}
                            <div className="col-span-1">
                                <SingleDatePicker
                                    value={dob}
                                    onDateChange={handleDateChange}
                                    customFormat={true}
                                    reservedDates={[]}
                                    error={!!errors.dob}
                                    errorMessage={errors?.dob?.message as string}
                                    label="Geburtsdatum"
                                    tableEdit={false}
                                    register={register("dob", {
                                        required: themeMessages.RequiredField,
                                    })}
                                />
                            </div>

                            {/* Phone number input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Telefonnummer*"
                                    fullWidth
                                    register={register("tel", {
                                        required: themeMessages.RequiredField,
                                        pattern: {
                                            value: /^(\+\d{1,3}[- ]?)?[\d ]*$/,
                                            message: themeMessages.InvalidTelefon,
                                        },
                                    })}
                                    error={!!errors?.tel}
                                    errorMessage={errors?.tel?.message as string}
                                    multiline
                                />
                            </div>

                            {/* Street address input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Strasse und Hausnummer*"
                                    fullWidth
                                    register={register("streetHouseAddress", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.streetHouseAddress}
                                    errorMessage={errors?.streetHouseAddress?.message as string}
                                    multiline
                                />
                            </div>

                            {/* Postal code input */}
                            <div className="col-span-1">
                                <TextInput
                                    type="number"
                                    label="PLZ*"
                                    fullWidth
                                    register={register("postalCode", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.postalCode}
                                    errorMessage={errors?.postalCode?.message as string}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        setValue("postalCode", parseInt(value.slice(0, 5)), {
                                            shouldValidate: true,
                                        });
                                    }}
                                />
                            </div>

                            {/* City input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Ort*"
                                    fullWidth
                                    register={register("place", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.place}
                                    errorMessage={errors?.place?.message as string}
                                    multiline
                                />
                            </div>

                            {/* Country input */}
                            <div className="col-span-1">
                                <TextInput
                                    label="Land*"
                                    fullWidth
                                    register={register("country", {
                                        required: themeMessages.RequiredField,
                                    })}
                                    error={!!errors.country}
                                    errorMessage={errors?.country?.message as string}
                                    multiline
                                />
                            </div>
                        </>
                    )}
                </div>

                {/* Button grid */}
                <div className="pt-8 grid grid-cols-12">
                    <div className="col-span-6 text-left">
                        <ButtonSecondary
                            type="button"
                            text="Zurück"
                            classes="w-28"
                            onClick={() => { router.back() }}
                        />
                    </div>
                    <div className="col-span-6 text-right">
                        <ButtonPrimary type="submit" text="Bestätigen" classes="w-28" disabled={newOrExistUser === "1" && errors?.cipher ? true : false} />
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