import { useRouter } from "next/router";
import { useState } from "react";
import TimePickerInput from "@blueprint/frontend/components/timePicker/timePicker";
import { themeMessages } from "@shared/constants";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import CheckBox from "@blueprint/frontend/components/checkBox/checkBox";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";

const SettingsForm = () => {
    // Router instance for navigation
    const router = useRouter();
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [workingWeek, setWorkingWeek] = useState(false);

    const {
        register,
        setValue,
        formState: { errors },
    } = useFormContext();

    const handleStartTimeChange = (newValue: any) => {
        setStartTime(newValue);
        setValue("startTime", newValue, { shouldValidate: true });
    };

    const handleEndTimeChange = (newValue: any) => {
        setEndTime(newValue);
        setValue("endTime", newValue, { shouldValidate: true });
    };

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
                    <p className="interFonts font-normal text-sm text-color707070 leading-[16.94px]">Durch die Angabe Ihrer Arbeitszeit aktualisiert sich Ihr Kalendar und Stundenplan.</p>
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
                        {...register("terms_condition")}
                        checked={workingWeek}
                        errorMessage={errors?.terms_condition?.message as string}
                        onChange={(e) => {
                            const isChecked = e?.target?.checked;
                            setWorkingWeek(isChecked);
                            setValue("terms_condition", isChecked, { shouldValidate: true });
                        }}>
                        <span className="text-color707070">
                            Ich möchte im Kalendar auch Samstag und Sonntag anzeigen.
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
                        register={register("Adresse", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.Adresse}
                        errorMessage={errors?.Adresse?.message as string}
                        onChange={(e) =>
                            setValue("Adresse", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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
                        register={register("Kontaktdaten", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.Kontaktdaten}
                        errorMessage={errors?.Kontaktdaten?.message as string}
                        onChange={(e) =>
                            setValue("Kontaktdaten", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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
                        register={register("Stornierung", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.Stornierung}
                        errorMessage={errors?.Stornierung?.message as string}
                        onChange={(e) =>
                            setValue("Stornierung", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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
                        register={register("Datenschutz", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.Datenschutz}
                        errorMessage={errors?.Datenschutz?.message as string}
                        onChange={(e) =>
                            setValue("Datenschutz", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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
                        register={register("Vorstellung", {
                            required: themeMessages.RequiredField,
                        })}
                        error={!!errors.Vorstellung}
                        errorMessage={errors?.Vorstellung?.message as string}
                        onChange={(e) =>
                            setValue("Vorstellung", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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