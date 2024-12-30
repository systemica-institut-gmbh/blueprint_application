import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import { SchedulingLayout } from "components/layout/layout";
import { useRouter } from "next/router";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import ExternalUserForm from "views/scheduling/user/externalUserForm";

const NewOrExistUser = () => {
    const router = useRouter();
    const { newOrExistUser } = router.query;

    const handleRegister = async (data: { [key: string]: string | number }): Promise<boolean | undefined> => {
        try {
            console.log('data', data)
        } catch (error: unknown) {
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    }

    return (
        <SchedulingLayout>
            <H1 text={newOrExistUser === "2" ? "Neuklient:in" : "Bestehende Klient:in"} className="!text-[32px] !leading-[38px] !font-semibold" />
            <H3 text={newOrExistUser === "2" ? "Sie interessieren sich für ein Erstgespräch." : "Sie wurden bereits als Klient:in aufgenommen und sind in Behandlung."} className="md:w-1/3 !text-color0E0E0E !font-medium pt-6" />
            <div className="pt-10">
                <HookFormProvider onSubmit={handleRegister}>
                    <ExternalUserForm />
                </HookFormProvider>
            </div>
        </SchedulingLayout>
    )
}

export default NewOrExistUser