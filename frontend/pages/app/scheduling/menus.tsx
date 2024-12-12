import ButtonPrimary from "@blueprint/frontend/components/button/buttonPrimary"
import H1 from "@blueprint/frontend/components/h1/h1"
import { AddressBookIcon, BrowsersIcon, CalendarIcon, IdentificationBadgeIcon, IntersectIcon } from "@blueprint/frontend/components/icons/icons"
import { themeColors } from "constants/colorCodes"
import { useRouter } from "next/router"

const TerminplanungMenus = () => {
    const router = useRouter()
    return (
        <div className="mb-10">
            <div className="flex justify-between items-center xs:mb-4 sm:mb-7">
                <H1 text="Terminplanung" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mt-10">
                <ButtonPrimary classes="!px-0" onClick={() => router.push("/app/scheduling/kalendar")}>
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
                <ButtonPrimary classes="!px-0">
                    <AddressBookIcon color={themeColors?.PrimaryBtnTxtColor} width="22" height="22" />
                    <span className="text-sm font-medium outline-none interFonts text-PrimaryBtnTxtColor">Vorschau</span>
                </ButtonPrimary>
            </div>
        </div>
    )
}

export default TerminplanungMenus