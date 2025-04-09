"use client";

import { useContext } from "react"
import { useRouter } from "next/navigation"
import { themeColors } from "@blueprint/frontend/constants/colorCodes"
import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary"
import H1 from "@blueprint/frontend/components/h1/h1"
import { AddressBookIcon, BrowsersIcon, CalendarIcon, IdentificationBadgeIcon, IntersectIcon } from "@blueprint/frontend/components/icons/icons"
import { AuthContext } from "context/auth.context";

/**
 * SchedulingMenus Component
 *
 * This component renders a menu with navigation options for scheduling features.
 * It displays a title and a grid of buttons, each leading to a different page within the scheduling section of the app.
 * Icons are used to visually represent the purpose of each menu option.
 *
 * @component
 * @returns {JSX.Element} A grid of navigation buttons for scheduling.
 */
const SchedulingMenus = () => {
    const router = useRouter()
    const { state: AuthState } = useContext(AuthContext) || {
        state: { userData: null }, // Initialize roleData with null
    };

    return (
        <div className="mb-10">
            <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
                <H1 text="Terminplanung" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mt-10">
                <ButtonPrimary classes="!px-0" onClick={() => router.push("/app/scheduling/calendar")}>
                    <CalendarIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Kalender</span>
                </ButtonPrimary>
                <ButtonPrimary classes="!px-0" onClick={() => router.push("/app/scheduling/services")}>
                    <IdentificationBadgeIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Terminangebote</span>
                </ButtonPrimary>
                <ButtonPrimary classes="!px-0" onClick={() => router.push("/app/scheduling/weeklyPlan")}>
                    <IntersectIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Wochenplan</span>
                </ButtonPrimary>
                <ButtonPrimary classes="!px-0" onClick={() => router.push("/app/scheduling/settings")}>
                    <BrowsersIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Einstellungen</span>
                </ButtonPrimary>
                <ButtonPrimary classes="!px-0" onClick={() => { window.open(`/scheduling/${AuthState?.userData?._id}`, '_blank') }}>
                    <AddressBookIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Vorschau</span>
                </ButtonPrimary>
            </div>
        </div>
    )
}

export default SchedulingMenus