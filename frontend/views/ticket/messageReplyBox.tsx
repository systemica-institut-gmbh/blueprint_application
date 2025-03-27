"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";
import { SubmitHandler, useForm } from "react-hook-form";
import markdownit from "markdown-it";
import { Grid } from "@mui/material";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import MarkdownEditor from "@blueprint/frontend/components/markdownEditor/markdownEditor";
import { errorResponseApiHandler } from "@blueprint/frontend/utils/errorResponseApiHandler";
import { ticketDeskReplyService } from "@blueprint/frontend/services/ticket/ticketService";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import CircularProgress from "@blueprint/frontend/components/circularProgress/circularProgress";
import FileUploadWrapper from "@blueprint/frontend/components/dragDropFileUpload/fileUploadWrapper";
import {
  getSanitationTokenService,
  processFileService,
} from "@blueprint/frontend/services/fileSanitation/fileSanitationService";
import { themeColors } from "@blueprint/frontend/constants/colorCodes";
import { AuthContext } from "context/auth.context";

interface MessageReplyInputs {
  textAsHtml: string;
  internalComment?: boolean;
  attachments?: File[];
}

export default function MessageReplyBox({
  id,
  fetchData,
}: {
  id?: string;
  fetchData: any;
}) {
  const router = useRouter();
  const { state: AuthState } = useContext(AuthContext) || {
    state: { roleData: null },
  };
  const handleDelete = (fileIndex: number) => {
    const updatedFiles = uploadedFiles.filter(
      (_, index) => index !== fileIndex
    );
    setUploadedFiles(updatedFiles);
  };
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    getValues,
    clearErrors,
    setError,
    reset,
    formState: { errors, isLoading },
  } = useForm<MessageReplyInputs>();

  const handleMarkdown = (value: string) => {
    setValue("textAsHtml", value);
  };

  useEffect(() => {
    setValue("attachments", uploadedFiles);
    setLoading(false);
  }, [uploadedFiles]);

  const getSanitationToken = async (): Promise<string> => {
    const tokenData = sessionStorage.getItem("sanitationToken");
    const currentTime = new Date().getTime();

    if (tokenData) {
      const { token, expiresAt } = JSON.parse(tokenData);

      if (currentTime < expiresAt) {
        return token;
      }
    }
    const newToken = await getSanitationTokenService();
    const expiresAt = currentTime + 3600000;
    if (newToken) {
      sessionStorage.setItem(
        "sanitationToken",
        JSON.stringify({ token: newToken, expiresAt })
      );
    }

    return newToken;
  };

  const handleSetFiles = async (files: File[]) => {
    setLoading(true);

    if (files.length === 0) {
      setError("attachments", {
        type: "manual",
        message: "At least one file is required.",
      });
      setTimeout(() => {
        setLoading(false);
      }, 1000);
      return;
    } else {
      clearErrors("attachments");
    }

    const token = await getSanitationToken();
    if (!token) {
      setTimeout(() => {
        //toast.custom(<Toast message="Internal Server Error" />);
        setLoading(false);
      }, 1000);
      return;
    }

    let successFiles: File[] = [];
    for (const file of files) {
      try {
        const response = await processFileService(file, token);

        if (response.status === 200) {
          successFiles.push(file);
          setUploadedFiles([...successFiles]);
        } else {
        }
      } catch (error) {
        console.log(`Failed to process file: ${file.name}`, error);
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    }
    setLoading(false);
  };

  const onSubmit: SubmitHandler<MessageReplyInputs> = async (data) => {
    const md = markdownit({ html: true });
    const inputText = data.textAsHtml || "";
    const result = md.render(inputText);

    const formData = new FormData();
    formData.append("textAsHtml", result);
    formData.append(
      "messageType",
      data.internalComment && AuthState?.roleData?.roleType !== 3
        ? "internal_comment"
        : "desk"
    );

    if (uploadedFiles.length > 0) {
      uploadedFiles.forEach((file) => {
        formData.append("attachments", file);
      });
    }
    if (!id) return;
    try {
      const res = await ticketDeskReplyService(id, formData);

      if (res.status === 200) {
        fetchData();
        reset();
        setUploadedFiles([]);
        // toast.custom(<Toast message="Reply submitted successfully!" />);
        return true;
      } else {
        return false;
      }
    } catch (error: unknown) {
      errorResponseApiHandler(error as AxiosError, router);
      return false;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="space-y-4" disabled={isLoading}>
        <div className="relative">
          <FileUploadWrapper
            setFiles={handleSetFiles}
            loading={loading}
            maxSize={1.5}
            acceptExtensions={["application/pdf"]}
            colorClassName="border-gray-400"
          >
            <MarkdownEditor
              markdown={getValues("textAsHtml")}
              onChange={handleMarkdown}
              errorMessage={errors?.textAsHtml?.message}
            />
          </FileUploadWrapper>
          <Grid item xs={12} sm={12} md={6} xl={6} sx={{ mt: [4, 0, 4] }}>
            {uploadedFiles.map((file, index) => (
              <div
                className="flex items-center my-1 xs:ml-0 sm:ml-3"
                style={{
                  overflowWrap: "anywhere",
                  paddingTop: index > 0 ? "12px" : 0,
                }}
                key={file.name}
              >
                {loading && <CircularProgress size={5} />}
                <div className="mr-2">
                  <svg
                    className="attachIcon"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.4995 6.24963L5.99112 12.8661C5.7567 13.1006 5.625 13.4185 5.625 13.75C5.625 14.0815 5.7567 14.3995 5.99112 14.6339C6.22554 14.8683 6.54348 15 6.875 15C7.20652 15 7.52446 14.8683 7.75888 14.6339L15.5173 6.7674C15.7495 6.53525 15.9336 6.25966 16.0592 5.95634C16.1849 5.65303 16.2495 5.32794 16.2495 4.99963C16.2495 4.67133 16.1849 4.34624 16.0592 4.04293C15.9336 3.73961 15.7495 3.46401 15.5173 3.23187C15.2852 2.99972 15.0096 2.81557 14.7063 2.68994C14.4029 2.5643 14.0778 2.49963 13.7495 2.49963C13.4212 2.49963 13.0961 2.5643 12.7928 2.68994C12.4895 2.81557 12.2139 2.99972 11.9818 3.23187L4.22335 11.0984C3.52009 11.8016 3.125 12.7555 3.125 13.75C3.125 14.7446 3.52009 15.6984 4.22335 16.4017C4.92661 17.1049 5.88044 17.5 6.875 17.5C7.86956 17.5 8.82339 17.1049 9.52665 16.4017L15.937 9.99964"
                      stroke="#7b7b7b"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-colorD91A32 interFonts text-base">
                  {file.name}
                </span>
                <span
                  className="ml-3 cursor-pointer cancelIcon"
                  onClick={() => handleDelete(index)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <path
                      d="M9 1L1 9"
                      stroke={themeColors.colorD91A32}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 9L1 1"
                      stroke={themeColors.colorD91A32}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            ))}
          </Grid>
          {loading && <CircularProgress />}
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
