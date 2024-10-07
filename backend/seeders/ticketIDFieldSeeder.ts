import { themeMessages } from "@blueprint/shared/constants";
import TicketIDField from "../../blueprint/backend/api/models/ticketIDModel";

/**
 * Seeds the ticketId fields into the database if it doesn't already exist.
 * @returns {Promise<void>} Promise indicating the completion of the seeding process.
 */
export const ticketIDFieldSeeder = async (): Promise<void> => {
    try {
        const entries = [
            { idName: "ID1", idValue: "IDval1" },
            { idName: "ID2", idValue: "IDval2" },
            { idName: "ID3", idValue: "IDval3" },
            { idName: "ID4", idValue: "IDval4" },
            { idName: "ID5", idValue: "IDval5" },
        ];

        // Loop through each entry and check if it exists before inserting
        for (const entry of entries) {
            const existingEntry = await TicketIDField.findOne({ idName: entry.idName });
            if (!existingEntry) {
                const ticketIDField = new TicketIDField(entry);
                await ticketIDField.save();
            } else {
            }
        }

        console.log("TicketIDField seeding completed.");
    } catch (error) {
        console.log(themeMessages.InternalServerError);
    }
};
