"use client";

import React from "react";
import { ServiceObject } from "@blueprint/shared/interfaces/calDavInterface";
import CheckBox from "@blueprint/frontend/components/checkBox/checkBox";
import Confirmation from "@blueprint/frontend/components/confirmation/confirmation";

/**
 * Props for the ServiceSelection component.
 */
interface ServiceSelectionProps {
    title?: string; // Optional title for the modal
    subTitle?: string; // Optional subtitle for the modal
    open: boolean; // Whether the modal is open or closed
    servicesList: ServiceObject[]; // List of available services to display
    selectedServices: ServiceObject[]; // List of selected service IDs
    handleServiceChange: (e: React.ChangeEvent<HTMLInputElement>, item: ServiceObject) => void; // Callback to handle service selection toggle
    agreeModel: () => void; // Callback to confirm selected services
    closeModel: () => void; // Callback to close the modal without changes
    errorMessage?: string // Error message
    additionalInputProps?: JSX.Element,
}

/**
 * ServiceSelection component is responsible for displaying a list of services and allowing users to select or deselect services.
 * It also provides the option to either confirm or cancel the selection.
 * 
 * @param {ServiceSelectionProps} props - The properties passed to the component.
 * @returns {JSX.Element | null} The rendered service selection modal, or null if the modal is closed.
 */
const ServiceSelection: React.FC<ServiceSelectionProps> = ({
    title,
    subTitle,
    open,
    servicesList,
    selectedServices,
    handleServiceChange,
    agreeModel,
    closeModel,
    errorMessage,
    additionalInputProps,
}) => {
    // If the modal is not open, return null to render nothing
    if (!open) return null;

    return (
        <Confirmation
            title={title ? title : "Leistungen bestätigen"}
            subTitle={subTitle ? subTitle : "Bitte wählen Sie die von Ihnen in diesem Zeitraum angebotenen Leistungen aus."}
            handleClose={closeModel}
            handleSubmit={agreeModel}
            body={
                <>
                    {additionalInputProps}
                    <div className="grid grid-cols-1 gap-4 mt-8">
                        {servicesList?.length > 0 && servicesList?.map((item, index) => {
                            return (
                                <div className="col col-12" key={`check${index}`}>
                                    <CheckBox
                                        checked={selectedServices.some(service => service._id === item._id)} // Check if the service object is selected by matching _id
                                        onChange={(e) => handleServiceChange(e, item)}
                                    >
                                        <span className="text-color707070 interFonts text-base font-normal">
                                            {item.serviceTitle}
                                        </span>
                                    </CheckBox>
                                </div>
                            );
                        })}
                        {errorMessage && (
                            <p className="validationErr text-sm text-colorD91A32">{errorMessage}</p>
                        )}
                    </div>
                </>
            }
        />
    );
};

export default ServiceSelection;
