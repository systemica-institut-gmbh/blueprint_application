import { AxiosError } from "axios";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import MarkdownEditor from "@blueprint/frontend/components/markdownEditor/markdownEditor";
import Toast, { toast } from "@blueprint/frontend/components/toast/toast";
import { themeMessages } from "@shared/constants";
import { SubmitHandler, useForm } from "react-hook-form";
import markdownit from "markdown-it";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ticketDeskReplyService } from "@blueprint/frontend/services/ticket/ticketService";
import CheckBox from "../../../blueprint/frontend/components/checkBox/checkBox";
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
  // Initialize react-hook-form methods and validation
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
    // ! parse markdown to html
    const md = markdownit();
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
        // let resData = res?.data?.data;
        // toast.custom(<Toast message={themeMessages?.Success} />);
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
