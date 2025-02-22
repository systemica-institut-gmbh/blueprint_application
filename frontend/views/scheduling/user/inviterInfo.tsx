"use client";

import { FC } from "react";
import H1 from "@blueprint/frontend/components/h1/h1";
import UserProfileInfo from "@blueprint/frontend/components/userProfileInfo/userProfileInfo";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";

// Props for the InviterInfo component.
interface InviterInfoProps {
    userData: UserAll; // User data that will be displayed in the inviter's profile section.
}

/**
 * InviterInfo component renders important information about an inviter.
 * It includes a header with a title and displays the user's profile information.
 * 
 * @param {InviterInfoProps} props - The props for the component containing user data.
 * @returns {JSX.Element} - The rendered JSX of the inviter information section.
 */
const InviterInfo: FC<InviterInfoProps> = ({ userData }) => {
    return (
        <div className="pt-12">
            {/* Title header */}
            <H1
                text="Wichtige Informationen"
                className="!text-[32px] !leading-[38px] !font-semibold !pb-4"
            />
            {/* User profile information section */}
            <UserProfileInfo userData={userData} />
        </div>
    );
};

export default InviterInfo;