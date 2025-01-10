import React, { useEffect, useState } from "react";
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
import { getCalDavByIdService } from "services/calDav/calDavService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { ICalDav } from "@blueprint/shared/interfaces/calDavInterface";

/**
 * Service Add Form component.
 * 
 * This component handles the form used to create or update a service. It fetches data from the server
 * for existing services (if a service ID is provided) and allows the user to input details such as the 
 * service title, duration, cost, description, and location.
 * 
 * @param {Object} props - The component props.
 * @param {string | string[] | undefined} [props.serviceId] - The service ID to fetch data for updating the form.
 * @returns {JSX.Element} The JSX representation of the form.
 */
const ServicesAddForm: React.FC<{ serviceId?: string | string[] | undefined }> = ({ serviceId }) => {
    const router = useRouter(); // Initialize the router for navigation
    const [getData, setGetData] = useState<ICalDav | null>(null); // State to store event data fetched from the server

    // Destructure form functions from the useFormContext hook
    const {
        register, // Registers input fields for form validation
        setValue, // Sets values in the form
        formState: { errors }, // Contains errors related to form validation
    } = useFormContext();

    /**
     * Fetches service data for updating the form fields when serviceId is provided.
     */
    useEffect(() => {
        const fetchData = async () => {
            if (serviceId) { // Check if the serviceId exists
                try {
                    // Make an API request to fetch the event details by ID
                    const response = await getCalDavByIdService(serviceId);
                    if (response?.status === 200) {
                        const responseData = response?.data?.data; // Extract the event data from the response
                        setGetData(responseData); // Store the fetched event data in the state
                        // Set the form values with the fetched event data
                        setValue("title", responseData.serviceTitle);
                        setValue("duration", responseData.serviceDuration);
                        setValue("cost", responseData.serviceCost);
                        setValue("description", responseData.serviceDescription);
                        setValue("street", responseData.serviceStreet);
                        setValue("place", responseData.servicePlace);
                        setValue("pincode", responseData.servicePincode);
                        setValue("country", responseData.serviceCountry);
                    }
                } catch (error) {
                    // Handle any errors during the API request
                    errorResponseApiHandler(error as AxiosError, router);
                }
            }
        };

        fetchData(); // Call the fetchData function when the component mounts or serviceId changes
    }, [serviceId]); // Dependency array, this effect will run when `serviced` changes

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
                        InputLabelProps={{
                            shrink: getData?.serviceDuration ? true : undefined,
                        }}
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
                        InputLabelProps={{
                            shrink: getData?.serviceCost ? true : undefined,
                        }}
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
                        InputLabelProps={{
                            shrink: getData?.serviceDescription ? true : undefined,
                        }}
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
                        register={register("street", { required: themeMessages.RequiredField })}
                        error={!!errors.street}
                        errorMessage={errors?.street?.message as string}
                        onChange={(e) => setValue("street", e?.target?.value, { shouldValidate: true })}
                        multiline
                        InputLabelProps={{
                            shrink: getData?.serviceStreet ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <TextInput
                        label="Ort*"
                        fullWidth
                        register={register("place", { required: themeMessages.RequiredField })}
                        error={!!errors.place}
                        errorMessage={errors?.place?.message as string}
                        onChange={(e) => setValue("place", e?.target?.value, { shouldValidate: true })}
                        multiline
                        InputLabelProps={{
                            shrink: getData?.servicePlace ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    <TextInput
                        type="number"
                        label="PLZ*"
                        fullWidth
                        register={register("pincode", { required: themeMessages.RequiredField })}
                        error={!!errors.pincode}
                        errorMessage={errors?.pincode?.message as string}
                        onChange={(e) => {
                            const value = e.target.value;
                            setValue &&
                                setValue("pincode", parseInt(value.slice(0, 5)), {
                                    shouldValidate: true,
                                });
                        }}
                        InputLabelProps={{
                            shrink: getData?.servicePincode ? true : undefined,
                        }}
                    />
                </div>
                <div className="md:col-span-1">
                    {/* TextInput for country with validation */}
                    <TextInput
                        label="Land*"
                        fullWidth
                        register={register("country", { required: themeMessages.RequiredField })}
                        error={!!errors.country}
                        errorMessage={errors?.country?.message as string}
                        onChange={(e) =>
                            setValue("country", e?.target?.value, {
                                shouldValidate: true,
                            })
                        }
                        multiline
                        InputLabelProps={{
                            shrink: getData?.serviceCountry ? true : undefined,
                        }}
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

export default ServicesAddForm;