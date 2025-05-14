import { TwoFactorAuth } from "@/components/portal/pages/dashboard/settings/security/two-factor-auth";
import { PasskeySetup } from "@/components/portal/pages/dashboard/settings/security/passkey-setup";

export default function SecuritySettingsPage() {
    return (
        <div className="wrap">
            <div className="space-y-6">
                <TwoFactorAuth />
                <PasskeySetup />
            </div>
        </div>
    );
}
