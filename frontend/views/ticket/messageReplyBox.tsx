import { AxiosError } from "axios";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import MarkdownEditor from "@blueprint/frontend/components/markdownEditor/markdownEditor";
import { SubmitHandler, useForm } from "react-hook-form";
import markdownit from "markdown-it";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ticketDeskReplyService } from "@blueprint/frontend/services/ticket/ticketService";
import { useContext, useState } from "react";
import { AuthContext } from "context/auth.context";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";

interface MessageReplyInputs {
  textAsHtml: string;
  internalComment?: boolean;
}

export default function MessageReplyBox({ id, fetchData }: { id?: string , fetchData: any}) {
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null }, // Initialize roleData with null
  };
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    getValues,
    reset,
    formState: { errors, isLoading },
  } = useForm<MessageReplyInputs>();
  const handleMarkdown = (value: string) => {
    setValue("textAsHtml", value);
  };

  const onSubmit: SubmitHandler<MessageReplyInputs> = async (data) => {
    const inputData = { ...data };
    const md = markdownit({html: true});
    const inputText = inputData.textAsHtml || "";
    const result = md.render(inputText);
    inputData.textAsHtml = result;
    delete inputData.internalComment
    if(!id) return
    const isInternalComment = data.internalComment;
    try {
      const res = await ticketDeskReplyService(
        id,  
        {
          messageType: (isInternalComment && AuthState?.roleData?.roleType !== 3) ? "internal_comment" : "desk",
          ...inputData
        }
      );

      if (res.status === 200) {
        fetchData();
        reset();
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError);
      return false;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="space-y-4" disabled={isLoading}>
        <div className="relative">
          <MarkdownEditor
            markdown={getValues("textAsHtml")}
            onChange={handleMarkdown}
            errorMessage={errors?.textAsHtml?.message}
          />
          {AuthState?.roleData?.roleType !== 3 && (
            <div className="absolute top-2 right-5 z-10">
              <div className="flex space-x-2 items-center">
                <CustomSwitch
                  {...register("internalComment")}
                  checked={getValues("internalComment")}
                  onChange={(e) => {
                    setValue("internalComment", e.target.checked);
                    trigger("internalComment");
                  }}
                />
                <span className="md:text-base text-xs">Internal Comment</span>
              </div>
            </div>
          )}
        </div>
        <ButtonSecondary text="Reply" type="submit" classes="w-full" />
      </fieldset>
    </form>
  );
}
