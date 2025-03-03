"use client";

import { FocusEvent } from "react";
import { themeMessages } from "@shared/constants";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";

/**
 * Props for the ExternalUserFormFields component
 */
export interface ExternalUserFormFieldsProps {
    dob: string | null; // Date of birth of the user
    onDateChange: (value: string | null) => void; // Callback to handle date change
    handleBlur: (name: string, value: string) => void; // Callback for blur event
    readOnlyCipher?: boolean; // Whether the cipher field is read-only
    showAllFields?: boolean; // Flag to show or hide all fields
    onCipherBlur?: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void; // Optional blur event handler for cipher field
    isEdit?: boolean; // Flag to indicate if the form is in edit mode
}

/**
 * A form component that handles user input for the external user details, 
 * such as cipher, email, name, date of birth, and address.
 * 
 * @param {ExternalUserFormFieldsProps} props - Component props including dob, handlers, and flags.
 * @returns {JSX.Element} - Rendered form fields with validation.
 */
const ExternalUserFormFields = ({
    onDateChange,
    dob,
    handleBlur,
    readOnlyCipher = false,
    showAllFields = true,
    onCipherBlur,
    isEdit = false
}: ExternalUserFormFieldsProps) => {
    const {
        register,
        setValue,
        getValues,
        formState: { errors },
    } = useFormContext();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1">
                <TextInput
                    label="Chiffre"
                    fullWidth
                    register={register("cipher", {
                        required: themeMessages.RequiredField,
                    })}
                    error={!!errors.cipher}
                    errorMessage={errors?.cipher?.message as string}
                    InputProps={{ readOnly: readOnlyCipher }}
                    InputLabelProps={{
                        shrink: getValues("cipher") || isEdit ? true : undefined,
                    }}
                    onBlur={onCipherBlur}
                />
            </div>

            {showAllFields && (
                <>
                    <div className="col-span-1">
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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

                    <div className="col-span-1">
                        <SingleDatePicker
                            value={dob}
                            onDateChange={onDateChange}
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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>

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
                            InputLabelProps={{
                                shrink: isEdit ? true : undefined,
                            }}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default ExternalUserFormFields;