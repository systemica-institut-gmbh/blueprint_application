import H1 from "@blueprint/frontend/components/h1/h1";
import UserProfileInfo from "@blueprint/frontend/components/userProfileInfo/userProfileInfo";
import { UserAll } from "@blueprint/shared/interfaces/userInterface";
import { FC } from "react";

interface InviterInfoProps {
    userData: UserAll;
}

const InviterInfo: FC<InviterInfoProps> = ({ userData }) => {
    return (
        <div className="pt-12">
            <H1 text="Wichtige Informationen" className="!text-[32px] !leading-[38px] !font-semibold !pb-4" />
            <UserProfileInfo userData={userData} />
        </div>
    );
};

export default InviterInfo;