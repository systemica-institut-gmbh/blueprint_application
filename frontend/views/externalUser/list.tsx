import { useRouter } from "next/router";
import { useState } from "react";
import { themeColors } from "constants/colorCodes";
import Table from "@blueprint/frontend/components/table/table";
import ButtonDashed from "@blueprint/frontend/components/button/buttonDashed";
import { TableColumn } from "@shared/interfaces/generalInterface";
import dayjs from "dayjs";
import CheckBox from "@blueprint/frontend/components/checkBox/checkBox";

/**
 * Props for ExternalUserList component
 * @interface ExternalUserProps
 * @property {Array} list - List of services with _id and serviceTitle.
 * @property {Function} setSelectedIds - Function to set the ID of the item to be deleted.
 * @property {string[]} selectedIds - List of selected IDs.
 * @property {number} userType - Type of user (1: active, 2: scheduled, 3: archived).
 */
interface ExternalUserProps {
    list: {
        _id: string;
        serviceTitle: string;
    }[];
    setSelectedIds: React.Dispatch<React.SetStateAction<{ scheduledUsers: string[], activeUsers: string[], archivedUsers: string[] }>>;
    selectedIds: string[]; // This will stay the same for the list being rendered
    userType: 1 | 2 | 3;
}

/**
 * ExternalUserList component renders a table of services with actions to edit or delete.
 * @param {ExternalUserProps} props - The component props
 * @returns {JSX.Element}
 */
const ExternalUserList: React.FC<ExternalUserProps> = ({ list, setSelectedIds, selectedIds, userType }) => {
    const router = useRouter(); // Initialize the router for navigation
    const [pencilIcon, setPencilIcon] = useState<boolean>(false); // State to control visibility of pencil icon (editing state)

    /**
     * Handles the checkbox toggle for each row in the table.
     * @param {string} id - The ID of the selected row.
     */
    const handleRowCheckboxToggle = (id: string) => {
        const userTypeKey = getUserTypeKey(); // Get the user type key (active, scheduled, archived)

        if (userTypeKey) {
            setSelectedIds((prev) => ({
                activeUsers: userTypeKey === "activeUsers" ? toggleSelection(prev.activeUsers, id) : [],
                scheduledUsers: userTypeKey === "scheduledUsers" ? toggleSelection(prev.scheduledUsers, id) : [],
                archivedUsers: userTypeKey === "archivedUsers" ? toggleSelection(prev.archivedUsers, id) : [],
            }));
        }
    };

    /**
     * Handles the select all checkbox functionality.
     * @param {boolean} isChecked - Whether the checkbox is checked or unchecked.
     */
    const handleSelectAll = (isChecked: boolean) => {
        const userTypeKey = getUserTypeKey(); // Get the user type key (active, scheduled, archived)

        if (userTypeKey) {
            const allIds = list.map((item) => item._id); // Get all IDs in the list
            setSelectedIds((prev) => ({
                activeUsers: userTypeKey === "activeUsers" ? (isChecked ? allIds : []) : [],
                scheduledUsers: userTypeKey === "scheduledUsers" ? (isChecked ? allIds : []) : [],
                archivedUsers: userTypeKey === "archivedUsers" ? (isChecked ? allIds : []) : [],
            }));
        }
    };

    /**
     * Helper function to toggle the selection of a row.
     * @param {string[]} currentSelection - The current selection array.
     * @param {string} id - The ID of the row to toggle.
     * @returns {string[]} - The updated selection array.
     */
    const toggleSelection = (currentSelection: string[], id: string): string[] => {
        return currentSelection.includes(id)
            ? currentSelection.filter((selectedId) => selectedId !== id) // Remove the ID if it's already selected
            : [...currentSelection, id]; // Add the ID if it's not selected
    };

    /**
     * Helper function to determine the user type key based on the userType prop.
     * @returns {string | null} - The user type key ('activeUsers', 'scheduledUsers', 'archivedUsers', or null).
     */
    const getUserTypeKey = (): "activeUsers" | "scheduledUsers" | "archivedUsers" | null => {
        switch (userType) {
            case 1:
                return 'activeUsers'; // Return activeUsers if userType is 1
            case 2:
                return 'scheduledUsers'; // Return scheduledUsers if userType is 2
            case 3:
                return 'archivedUsers'; // Return archivedUsers if userType is 3
            default:
                return null; // Return null if userType is invalid
        }
    };

    const isAllSelected = selectedIds.length === list.length; // Check if all items are selected

    /**
     * Column definitions for the CMS table.
     * @type {TableColumn[]}
     */
    const columns: TableColumn[] = [
        {
            header: (
                <CheckBox checked={isAllSelected} onChange={(e) => handleSelectAll(e.target.checked)}>
                    <></>
                </CheckBox>
            ),
            key: "", // Key for the data to be displayed in this column
            sortable: false, // Allows sorting on this column
            tdClassName: "w-[5%]",
            render: (item: any) => (
                <CheckBox checked={selectedIds.includes(item._id)} onChange={() => handleRowCheckboxToggle(item._id)}>
                    <></>
                </CheckBox>
            ),
        },
        {
            header: "Chiffre", // Column header text
            key: "cipher", // Key for the data to be displayed in this column
            sortable: true, // Allows sorting on this column
            sortOrder: "ascending", // Default sorting order
            tdClassName: "w-[20%]", // Class for table cell width
            render: (item: any) => ( // Render function for this column's content
                <div
                    className="cursor-pointer text-colorD91A32"
                    onClick={() => {
                        router.push(`/app/external-user/edit/${item?._id}`); // Navigate to edit page
                    }}
                >
                    {item.cipher} // Display the cipher value
                </div>
            ),
        },
        {
            header: "Vorname", // Column header text
            key: "firstName", // Key for the data to be displayed in this column
            sortable: true, // Allows sorting on this column
            sortOrder: "ascending", // Default sorting order
            tdClassName: "w-[15%]", // Class for table cell width
        },
        {
            header: "Nachname", // Column header text
            key: "lastName", // Key for the data to be displayed in this column
            sortable: true, // Allows sorting on this column
            sortOrder: "ascending", // Default sorting order
            tdClassName: "w-[15%]", // Class for table cell width
        },
        {
            header: "Erstellungsdatum", // Column header text
            key: "createdAt", // Key for the data to be displayed in this column
            sortable: true, // Allows sorting on this column
            sortOrder: "ascending", // Default sorting order
            tdClassName: "w-[15%]", // Class for table cell width
            render: (item: any) => ( // Render function for this column's content
                <>{dayjs(item.createdAt).format("DD.MM.YYYY")}</> // Format and display creation date
            ),
        },
        {
            header: "", // Empty header for the actions column
            tdClassName: "w-[10%]", // Class for table cell width
            actionButtons: {
                edit: { // Edit action button configuration
                    display: true, // Show the edit button
                    onClick: (item) => {
                        router.push(`/app/external-user/edit/${item?._id}`); // Navigate to edit page
                    },
                },
            },
        },
    ];

    /**
     * Navigate to the page for adding a new service.
     */
    const handleAddPage = () => {
        router.push(`/app/external-user/add`); // Navigate to the add new service page
    };

    return (
        <>
            {list?.length === 0 && <div className="h-8"></div>} // Display spacing if list is empty

            {list?.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-1">
                    <Table data={list} columns={columns} /> // Render table with the data
                </div>
            )}
            {userType === 1 &&
                <ButtonDashed
                    text="Bitte klicken, um ein neues Element hinzuzufügen."
                    containerClasses={`w-full !py-3`}
                    isPencilIconVisible
                    pencilIconColor={pencilIcon ? themeColors?.colorD91A32 : "#fff"}
                    onClick={pencilIcon ? handleAddPage : () => { }}
                    onMouseEnter={() => setPencilIcon(true)} // Show pencil icon on hover
                    onMouseLeave={() => setPencilIcon(false)} // Hide pencil icon when mouse leaves
                />
            }
        </>
    );
};

export default ExternalUserList;