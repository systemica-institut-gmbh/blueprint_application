"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import { themeMessages } from "@blueprint/shared/constants";
import TimePickerInput from "@blueprint/frontend/components/timePicker/timePicker";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import CheckBox from "@blueprint/frontend/components/checkBox/checkBox";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import { AuthContext } from "context/auth.context";

/**
 * SettingsForm component allows the user to configure their working hours,
 * weekend availability, and personal information for appointment booking.
 */
const SettingsForm = () => {
    // Router instance for navigation
    const router = useRouter();

    // State hooks for managing start and end times, and working week availability
    const [startTime, setStartTime] = useState<Date | dayjs.Dayjs | null>(null); // State for start time of availability
    const [endTime, setEndTime] = useState<Date | dayjs.Dayjs | null>(null); // State for end time of availability
    const [workingWeek, setWorkingWeek] = useState<boolean>(false); // State to indicate if weekend availability is enabled

    // Retrieve authentication state (user data) from context
    const { state: AuthState } = useContext(AuthContext) || { state: { userData: { scheduling: null } } };

    // Extract scheduling data from user data
    const settingsData = AuthState.userData.scheduling;

    // Form context for managing form values and validation
    const { register, setValue, formState: { errors } } = useFormContext();

    /**
     * Handles the change of the start time input.
     * Updates the start time state and form value.
     * @param newValue - The new value for the start time input
     */
    const handleStartTimeChange = (newValue: any) => {
        setStartTime(newValue); // Update the start time state
        setValue("startTime", newValue, { shouldValidate: true }); // Update the form value and trigger validation
    };

    /**
     * Handles the change of the end time input.
     * Updates the end time state and form value.
     * @param newValue - The new value for the end time input
     */
    const handleEndTimeChange = (newValue: any) => {
        setEndTime(newValue); // Update the end time state
        setValue("endTime", newValue, { shouldValidate: true }); // Update the form value and trigger validation
    };

    /**
     * Effect hook to initialize the form with user scheduling data when available.
     * Converts the start time and end time strings to Day.js objects and sets the corresponding form values.
     */
    useEffect(() => {
        if (settingsData) {
            // Convert the start time and end time strings to Day.js objects
            const startTimeObj = dayjs().hour(parseInt(settingsData.startTime.split(":")[0], 10))
                .minute(parseInt(settingsData.startTime.split(":")[1], 10))
                .second(0)
                .millisecond(0);

            const endTimeObj = dayjs().hour(parseInt(settingsData.endTime.split(":")[0], 10))
                .minute(parseInt(settingsData.endTime.split(":")[1], 10))
                .second(0)
                .millisecond(0);

            setStartTime(startTimeObj); // Set the start time state
            setEndTime(endTimeObj); // Set the end time state
            setValue("startTime", startTimeObj, { shouldValidate: true }); // Set form value for start time
            setValue("endTime", endTimeObj, { shouldValidate: true }); // Set form value for end time

            setWorkingWeek(settingsData.availableOnWeekend); // Set working week state (whether available on weekends)
            setValue("availableOnWeekend", settingsData.availableOnWeekend, { shouldValidate: true }); // Set form value for weekend availability

            // Set additional form values from the user's settings
            setValue("personalInfo", settingsData.personalInfo, { shouldValidate: true });
            setValue("address", settingsData.address, { shouldValidate: true });
            setValue("contactDetails", settingsData.contactDetails, { shouldValidate: true });
            setValue("cancellation", settingsData.cancellation, { shouldValidate: true });
            setValue("dataProtection", settingsData.dataProtection, { shouldValidate: true });
            setValue("performance", settingsData.performance, { shouldValidate: true });
        }
    }, [settingsData, setValue]); // Dependency array to trigger effect when settingsData or setValue change

    return (
        <>
            <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                <p className={`font-bold xs:text-xl sm:text-C28 text-color0E0E0E interFonts`}>
                    Einstellungen
                </p>
            </div>
            <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-4">
                <p className={`font-bold xs:text-sm sm:text-lg text-color3C3C3C interFonts`}>
                    Arbeitszeit
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TimePickerInput
                        label="Start"
                        value={startTime}
                        onChange={handleStartTimeChange}
                        register={register("startTime", { required: "Time is required" })}
                        error={!!errors.startTime}
                        errorMessage={errors.startTime?.message as string}
                    />
                </div>
                <div className="md:col-span-1">
                    <TimePickerInput
                        label="End"
                        value={endTime}
                        onChange={handleEndTimeChange}
                        register={register("endTime", { required: "Time is required" })}
                        error={!!errors.endTime}
                        errorMessage={errors.endTime?.message as string}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">Durch die Angabe Ihrer Arbeitszeit aktualisiert sich Ihr calendar und Stundenplan.</p>
                </div>
            </div>
            <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-8">
                <p className={`font-bold xs:text-sm sm:text-lg text-color3C3C3C interFonts`}>
                    Arbeitswoche
                </p>
            </div>
            <div className="grid grid-cols-1 gap-4 mt-4">
                <div className="col col-12">
                    <CheckBox
                        {...register("availableOnWeekend")}
                        checked={workingWeek}
                        errorMessage={errors?.availableOnWeekend?.message as string}
                        onChange={(e) => {
                            const isChecked = e?.target?.checked;
                            setWorkingWeek(isChecked);
                            setValue("availableOnWeekend", isChecked, { shouldValidate: true });
                        }}>
                        <span className="text-color707070">
                            Ich möchte im calendar auch Samstag und Sonntag anzeigen.
                        </span>
                    </CheckBox>
                </div>
            </div>

            <div className="flex justify-between items-center xs:mb-4 sm:mb-7 mt-8">
                <p className={`font-bold xs:text-sm sm:text-lg text-color3C3C3C interFonts`}>
                    Angaben für Ihre Terminbuchungsoption
                </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Persönliche Angaben"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("personalInfo", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.personalInfo}
                        errorMessage={errors?.personalInfo?.message as string}
                        onChange={(e) =>
                            setValue("personalInfo", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.personalInfo ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">0123</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Adresse"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("address", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.address}
                        errorMessage={errors?.address?.message as string}
                        onChange={(e) =>
                            setValue("address", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.address ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">123</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Kontaktdaten"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("contactDetails", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.contactDetails}
                        errorMessage={errors?.contactDetails?.message as string}
                        onChange={(e) =>
                            setValue("contactDetails", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.contactDetails ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">234</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Stornierung"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("cancellation", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.cancellation}
                        errorMessage={errors?.cancellation?.message as string}
                        onChange={(e) =>
                            setValue("cancellation", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.cancellation ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">345</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Datenschutz"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("dataProtection", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.dataProtection}
                        errorMessage={errors?.dataProtection?.message as string}
                        onChange={(e) =>
                            setValue("dataProtection", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.dataProtection ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">567</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="text"
                        label="Vorstellung"
                        fullWidth
                        multiline
                        minRows={4}
                        register={register("performance", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.performance}
                        errorMessage={errors?.performance?.message as string}
                        onChange={(e) =>
                            setValue("performance", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        InputLabelProps={{
                            shrink: settingsData?.performance ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <p className="interFonts font-medium text-sm text-color707070 leading-[16.94px]">Hinweis</p>
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">789</p>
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
}

export default SettingsForm