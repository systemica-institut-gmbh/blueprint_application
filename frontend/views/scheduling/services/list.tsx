"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TableColumn } from "@blueprint/shared/interfaces/generalInterface";
import Table from "@blueprint/frontend/components/table/table";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";

/**
 * Props for ServicesList component
 * @interface ServicesListProps
 * @property {Array} list - List of services with _id and serviceTitle.
 * @property {Function} setOpen - Function to set the open state of the delete confirmation modal.
 * @property {Function} setDeleteId - Function to set the ID of the item to be deleted.
 */
interface ServicesListProps {
    list: {
        _id: string;
        serviceTitle: string;
    }[];
    setOpen: (open: boolean) => void;
    setDeleteId: (id: string | null) => void;
}

/**
 * ServicesList component renders a table of services with actions to edit or delete.
 * @param {ServicesListProps} props - The component props
 * @returns {JSX.Element}
 */
const ServicesList: React.FC<ServicesListProps> = ({ list, setOpen, setDeleteId }) => {
    const router = useRouter(); // Initialize the router for navigation
    const [pencilIcon, setPencilIcon] = useState<boolean>(false); // State to control visibility of pencil icon (editing state)

    /**
     * Column definitions for the CMS table.
     * @type {TableColumn[]}
     */
    const columns: TableColumn[] = [
        {
            header: "Terminangebot", // Column header text
            key: "serviceTitle", // Key for the data to be displayed in this column
            sortable: true, // Allows sorting on this column
            sortOrder: "ascending", // Default sorting order
            tdClassName: "w-[75%]", // Class for table cell width
            render: (item: any) => ( // Render function for this column's content
                <div
                    className="cursor-pointer text-color707070 hover:text-colorD91A32"
                    onClick={() => {
                        window.open(`/scheduling/service/${item._id}`, '_blank', 'noopener,noreferrer');
                    }}
                >
                    {item.serviceTitle} {/* Display the service title */}
                </div>
            ),
        },
        {
            header: "", // Empty header for the actions column
            tdClassName: "w-[10%]", // Class for table cell width
            actionButtons: {
                edit: { // Edit action button configuration
                    display: true, // Show the edit button
                    onClick: (item) => {
                        router.push(`/app/scheduling/services/edit/${item?._id}`); // Navigate to edit page
                    },
                },
                delete: { // Delete action button configuration
                    display: true, // Show the delete button
                    onClick: (item) => {
                        setOpen(true); // Open the delete confirmation modal
                        setDeleteId(item?._id || null); // Set the ID of the item to be deleted
                    },
                },
            },
        },
    ];

    /**
     * Navigate to the page for adding a new service.
     */
    const handleAddPage = () => {
        router.push("/app/scheduling/services/add"); // Navigate to the add new service page
    };

    return (
        <>
            {list?.length === 0 && <div className="h-8"></div>}

            {list?.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-1">
                    <Table data={list} columns={columns} />
                </div>
            )}
            <ButtonDashed
                text="Bitte klicken, um ein neues Element hinzuzufügen."
                containerClasses={`w-full !py-3`}
                isPencilIconVisible
                pencilIconColor={pencilIcon ? themeColors?.colorD91A32 : "#fff"}
                onClick={pencilIcon ? handleAddPage : () => { }}
                onMouseEnter={() => setPencilIcon(true)}
                onMouseLeave={() => setPencilIcon(false)}
            />
        </>
    );
};

export default ServicesList;