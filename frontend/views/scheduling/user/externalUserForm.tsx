import { useState } from "react";
import { useRouter } from "next/router";
import { AxiosError } from "axios";
import { getCipherService } from "services/calDav/calDavService";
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
const ExternalUserForm: React.FC = () => {
    const router = useRouter();
    const { creatorId } = router.query;

    try {
        const [dob, setDOB] = useState<string | null>(null);

        // Access form methods and state from HookFormProvider
        const {
            register,
            setValue,
            getValues,
            formState: { errors },
        } = useFormContext();

        /**
         * Handles changes to the date of birth field.
         * 
         * @param {string | null} value - The selected date value.
         */
        const handleDateChange = (value: string | null) => {
            const formattedDate = value || ""; // Ensure the value is always a string
            setDOB(formattedDate); // Update state only when a date is picked
            setValue("dob", formattedDate, { shouldValidate: true }); // Manually set the date value in the form
            handleBlur("dob", formattedDate); // Call handleBlur with the field name and value
        };

        /**
         * Handles the blur event for form fields, validating and fetching the cipher if all required fields are filled.
         * 
         * @param {string} name - The name of the field that triggered the blur event.
         * @param {string} value - The value of the field that triggered the blur event.
         */
        const handleBlur = async (name: string, value: string) => {
            try {
                const firstName = name === "firstName" ? value : getValues("firstName");
                const lastName = name === "lastName" ? value : getValues("lastName");
                const dobV = name === "dob" ? value : getValues("dob");

                if (firstName && lastName && dobV) {
                    const data = { firstName, lastName, dob: dobV, userId: creatorId };
                    const response = await getCipherService(data);
                    setValue("cipher", response?.data?.data, { shouldValidate: true });
                }
            } catch (error) {
                errorResponseApiHandler(error as AxiosError);
            }
        };

        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-1">
                        <TextInput
                            label="Chiffre"
                            fullWidth
                            register={register("cipher")}
                            InputProps={{ readOnly: true }}
                            InputLabelProps={{
                                shrink: getValues("cipher") ? true : undefined,
                            }}
                        />
                    </div>

                    {/* TextInput for "Vorname" */}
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

                    {/* TextInput for "Nachname" */}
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

                    <div className="col-span-1">
                        <TextInput
                            label="Telefonnummer*"
                            fullWidth
                            register={register("telefonnummer", {
                                required: themeMessages.RequiredField,
                                pattern: {
                                    value: /^(\+\d{1,3}[- ]?)?[\d ]*$/,
                                    message: themeMessages.InvalidTelefon,
                                },
                            })}
                            error={!!errors?.telefonnummer}
                            errorMessage={errors?.telefonnummer?.message as string}
                            multiline
                        />
                    </div>

                    <div className="col-span-1">
                        {/* TextInput for street address with validation */}
                        <TextInput
                            label="Strasse und Hausnummer*"
                            fullWidth
                            register={register("strasse_und_hausnummer", {
                                required: themeMessages.RequiredField,
                            })}
                            error={!!errors.strasse_und_hausnummer}
                            errorMessage={errors?.strasse_und_hausnummer?.message as string}
                            multiline
                        />
                    </div>
                    <div className="col-span-1">
                        {/* TextInput for postal code with validation */}
                        <TextInput
                            type="number"
                            label="PLZ*"
                            fullWidth
                            register={register("plz", {
                                required: themeMessages.RequiredField,
                            })}
                            error={!!errors.plz}
                            errorMessage={errors?.plz?.message as string}
                            onChange={(e) => {
                                const value = e.target.value;
                                setValue("plz", parseInt(value.slice(0, 5)), {
                                    shouldValidate: true,
                                });
                            }}
                        />
                    </div>
                    <div className="col-span-1">
                        {/* TextInput for city with validation */}
                        <TextInput
                            label="Ort*"
                            fullWidth
                            register={register("ort", {
                                required: themeMessages.RequiredField,
                            })}
                            error={!!errors.ort}
                            errorMessage={errors?.ort?.message as string}
                            multiline
                        />
                    </div>
                    <div className="col-span-1">
                        {/* TextInput for country with validation */}
                        <TextInput
                            label="Land*"
                            fullWidth
                            register={register("land", {
                                required: themeMessages.RequiredField,
                            })}
                            error={!!errors.land}
                            errorMessage={errors?.land?.message as string}
                            multiline
                        />
                    </div>
                </div>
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
                        <ButtonPrimary type="submit" text="Bestätigen" classes="w-28" />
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