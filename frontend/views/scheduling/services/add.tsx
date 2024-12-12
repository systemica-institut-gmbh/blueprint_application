import { useRouter } from "next/router";
import { themeColors } from "constants/colorCodes";
import { themeMessages } from "@shared/constants";
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { PencilIcon } from "@blueprint/frontend/components/icons/icons";
import TextArea from "@blueprint/frontend/components/textArea/textArea";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import H2 from "@blueprint/frontend/components/h2/h2";

const ServicesAddForm = () => {
    const router = useRouter();

    const {
        register,
        setValue,
        formState: { errors },
    } = useFormContext();

    return (
        <>
            <div className="flex items-center justify-between w-full editicon">
                <TextArea
                    rows={1}
                    placeholder={"{{Terminangebot}}"}
                    className={`py-1 text-4xl font-bold text-color0E0E0E w-full resize-none custom-placeholder`}
                    register={register("title", { required: themeMessages?.RequiredField })}
                    onChange={(e) =>
                        setValue("title", e?.target?.value, {
                            shouldValidate: true,
                        })
                    }
                />
                <div className="flex items-center">
                    <div className="mr-2 edit-svg">
                        <PencilIcon color={themeColors?.colorD91A32} />
                    </div>
                </div>
            </div>
            {errors?.title?.message && <p className="validationErr text-sm text-colorD91A32">{errors?.title?.message as string}</p>}

            <div className="flex justify-between items-center pt-3 pb-6 mt-4">
                <H2 text="Relevante Angaben" className="!text-xl" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="md:col-span-1">
                    <TextInput
                        type="number"
                        label="Dauer*"
                        fullWidth
                        register={register("duration", { required: themeMessages?.RequiredField })}
                        error={!!errors.duration}
                        errorMessage={errors?.duration?.message as string}
                        onChange={(e) =>
                            setValue("duration", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        multiline
                    />
                </div>
                <div className="md:col-span-1">
                    <TextInput
                        type="number"
                        label="Kosten*"
                        fullWidth
                        register={register("cost", { required: themeMessages?.RequiredField })}
                        error={!!errors.cost}
                        errorMessage={errors?.cost?.message as string}
                        onChange={(e) =>
                            setValue("cost", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        multiline
                    />
                </div>
                <div className="md:col-span-2">
                    <TextInput
                        type="text"
                        label="Beschreibung"
                        fullWidth
                        register={register("description")}
                        error={!!errors.description}
                        errorMessage={errors?.description?.message as string}
                        onChange={(e) =>
                            setValue("description", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        rows={4}
                        multiline
                    />
                </div>
            </div>

            <div className="flex justify-between items-center pt-10 pb-6">
                <H2 text="Ort" className="!text-xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="md:col-span-1">
                    <TextInput
                        label="Strasse und Hausnummer*"
                        fullWidth
                        register={register("strasse_und_hausnummer", { required: themeMessages.RequiredField })}
                        error={!!errors.strasse_und_hausnummer}
                        errorMessage={errors?.strasse_und_hausnummer?.message as string}
                        onChange={(e) => setValue("StrasseundHausnummer", e?.target?.value, { shouldValidate: true })}
                        multiline
                    />
                </div>
                <div className="md:col-span-1">
                    <TextInput
                        label="Ort*"
                        fullWidth
                        register={register("ort", { required: themeMessages.RequiredField })}
                        error={!!errors.ort}
                        errorMessage={errors?.ort?.message as string}
                        onChange={(e) => setValue("ort", e?.target?.value, { shouldValidate: true })}
                        multiline
                    />
                </div>
                <div className="md:col-span-1">
                    <TextInput
                        type="number"
                        label="PLZ*"
                        fullWidth
                        register={register("plz", { required: themeMessages.RequiredField })}
                        error={!!errors.plz}
                        errorMessage={errors?.plz?.message as string}
                        onChange={(e) => {
                            const value = e.target.value;
                            setValue &&
                                setValue("plz", parseInt(value.slice(0, 5)), {
                                    shouldValidate: true,
                                });
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    {/* TextInput for country with validation */}
                    <TextInput
                        label="Land*"
                        fullWidth
                        register={register("land", { required: themeMessages.RequiredField })}
                        error={!!errors.land}
                        errorMessage={errors?.land?.message as string}
                        onChange={(e) =>
                            setValue("land", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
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
    )
}
export default ServicesAddForm