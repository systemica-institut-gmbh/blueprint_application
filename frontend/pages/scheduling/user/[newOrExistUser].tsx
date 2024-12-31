import { Types } from "mongoose";
import { useContext } from "react";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { SchedulingLayout } from "components/layout/layout";
import ExternalUserForm from "views/scheduling/user/externalUserForm";
import H1 from "@blueprint/frontend/components/h1/h1";
import H3 from "@blueprint/frontend/components/h3/h3";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";
import { createNewUserService } from "services/externalUser/externalUserService";
import { IExternalUser } from "@blueprint/shared/interfaces/externalUserInterface";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { SchedulingContext } from "context/scheduling.context";

/**
 * NewOrExistUser component for managing user registration and existing user interaction.
 * 
 * This component handles the registration of a new user or managing an existing user based on the 
 * query parameter 'newOrExistUser'. It shows a form for the user to submit their details.
 *
 * @returns {JSX.Element} The rendered component for either new user registration or existing user management.
 */
const NewOrExistUser = () => {
    const router = useRouter();
    const { newOrExistUser } = router.query;

    // Extracting the user state from the scheduling context
    const { state: SchedulingState, dispatch: SchedulingDispatch } = useContext(SchedulingContext) || {
        state: { user: { _id: "" }, service: { _id: "" } },
        dispatch: () => { },
    };

    // Handles the registration of a new user or manages an existing user depending on the 'newOrExistUser' value.
    const handleRegister = async (data: IExternalUser): Promise<boolean | undefined> => {
        try {
            // Check if a user exists in the scheduling state
            if (SchedulingState?.user?._id) {
                // Handle the case where the user is an existing client (newOrExistUser = "1")
                if (newOrExistUser === "1") {
                    SchedulingDispatch({
                        type: "SCHEDULING_APPOINTMENT",
                        payload: { appointment: { cipher: data.cipher } },
                    });
                    router.push(`/scheduling/appointment/${SchedulingState?.service?._id}`)
                }
                // Handle the case where the user is a new client (newOrExistUser = "2")
                else if (newOrExistUser === "2") {
                    const response = await createNewUserService({
                        ...data,
                        userId: SchedulingState.user._id as unknown as Types.ObjectId,
                    });
                    // Show a toast message if registration is successful
                    if (response?.status === 200) {
                        toast.custom(<Toast message={response?.data?.message} />);
                    }
                }
            }
        } catch (error: unknown) {
            // Handle errors that occur during the API call
            errorResponseApiHandler(error as AxiosError, router);
            return false;
        }
    };

    return (
        <SchedulingLayout>
            <H1
                text={newOrExistUser === "2" ? "Neuklient:in" : "Bestehende Klient:in"}
                className="!text-[32px] !leading-[38px] !font-semibold"
            />
            <H3
                text={
                    newOrExistUser === "2"
                        ? "Sie interessieren sich für ein Erstgespräch."
                        : "Sie wurden bereits als Klient:in aufgenommen und sind in Behandlung."
                }
                className="md:w-1/3 !text-color0E0E0E !font-medium pt-6"
            />
            <div className="pt-10">
                <HookFormProvider onSubmit={handleRegister}>
                    <ExternalUserForm newOrExistUser={newOrExistUser} />
                </HookFormProvider>
            </div>
        </SchedulingLayout>
    );
};

export default NewOrExistUser;