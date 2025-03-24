"use client";

import { AxiosError } from "axios";
import MarkdownIt from "markdown-it";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { themeMessages } from "@blueprint/shared/constants";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import MarkdownEditor from "@blueprint/frontend/components/markdownEditor/markdownEditor";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { createTicketNoteService } from "@blueprint/frontend/services/ticket/ticketService";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";

type NoteInputs = {
    textAsHtml: string;
    id: string;
};

export default function NoteCreateBox({
    id,
    fetchData
}: {
    id?: string,
    fetchData: () => void
}) {
    const router = useRouter();
    // Initialize react-hook-form methods and validation
    const {
        handleSubmit,
        setValue,
        getValues,
        reset,
        formState: { errors, isLoading },
        setError,
        clearErrors,
        trigger

    } = useForm<NoteInputs>();
    const handleMarkdown = (value: string) => {
        setValue("textAsHtml", value);
        trigger("textAsHtml");
        if (value) {
            clearErrors('textAsHtml');
        }
    };


    const onSubmit: SubmitHandler<NoteInputs> = async (data) => {


        if (!id) return
        if (!getValues('textAsHtml')) {
            return setError('textAsHtml', {
                type: 'required',
                message: 'This field is required'
            })
        }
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
            const res = await createTicketNoteService(id, inputData);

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
            errorResponseApiHandler(error as AxiosError, router);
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
