import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import MarkdownEditor from "@blueprint/frontend/components/markdownEditor/markdownEditor";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { createTicketNoteService } from "@blueprint/frontend/services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { themeMessages } from "@shared/constants";
import { AxiosError } from "axios";
import MarkdownIt from "markdown-it";
import { SubmitHandler, useForm } from "react-hook-form";

type NoteInputs = {
    textAsHtml: string;
    ticketId: string;
};

export default function NoteCreateBox({
    ticketId,
    fetchData
} : {
    ticketId?: string,
    fetchData: () => void
}) {
    // Initialize react-hook-form methods and validation
    const {
        register,
        handleSubmit,
        setValue,
        trigger,
        getValues,
        reset,
        formState: { errors, isLoading },
    } = useForm<NoteInputs>();
    const handleMarkdown = (value: string) => {
        setValue("textAsHtml", value);
    };

    

    const onSubmit: SubmitHandler<NoteInputs> = async (data) => {
        if(!ticketId) return
        const inputData = { ...data };
        // ! parse markdown to html
        const md = MarkdownIt();
        const result = md.render(inputData.textAsHtml);
        inputData.textAsHtml = result;

        const formData = new FormData();

        // Append form data fields
        for (const [key, value] of Object.entries(inputData)) {
            formData.append(key, value as string | Blob);
        }

        try {
        const res = await createTicketNoteService(ticketId, inputData);

        if (res.status === 200) {
            // let resData = res?.data?.data;
            toast.custom(<Toast message={themeMessages?.Success} />);
            fetchData();
            reset();
            return true;
        } else {
            // Return false if response status is not 200
            return false;
        }
        } catch (error: unknown) {
            // Handle API error and redirect
            errorResponseApiHandler(error as AxiosError);
            return false;
        }
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <fieldset className="space-y-4" disabled={isLoading}>
                <MarkdownEditor
                markdown={getValues("textAsHtml")}
                onChange={handleMarkdown}
                errorMessage={errors?.textAsHtml?.message}
                />
                <ButtonSecondary text="Save" type="submit" classes="w-full" />
            </fieldset>
        </form>
    )
}
