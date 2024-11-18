import { themeMessages } from "@blueprint/shared/constants";
import TextInput from "../../../blueprint/frontend/components/textInput/textInput";
import { themeInputSizes } from "../../../blueprint/frontend/constants/inputSizes";
import { themeColors } from "../../../blueprint/frontend/constants/colorCodes";
import { SubmitHandler, useForm } from "react-hook-form";
import ButtonSecondary from "../../../blueprint/frontend/components/button/buttonSecondary";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Toast from "../../../blueprint/frontend/components/toast/toast";
import markdownit from "markdown-it";
import FileUpload from "../../../blueprint/frontend/components/dragDropFileUpload/dragzoneFileUpload";
import CircularProgress from "../../../blueprint/frontend/components/circularProgress/circularProgress";
import { createTicketService } from "../../../blueprint/frontend/services/ticket/ticketService";
import { PencilIcon } from "../../../blueprint/frontend/components/icons/icons";
import TextAreaUncontrolled from "../../../blueprint/frontend/components/textArea/textAreaUncontrolled";
import { errorResponseApiHandler } from "../../../blueprint/frontend/utils/errorResponseApiHandler";
import { AxiosError } from "axios";
import {
  getSanitationTokenService,
  processFileService,
} from "../../../blueprint/frontend/services/fileSanitation/fileSanitationService";
import H1 from "../../../blueprint/frontend/components/h1/h1";
import { Grid } from "@mui/material";
import CustomizedAutocomplete from "../../../blueprint/frontend/components/customAutoComplete/customAutoComplete";
import {
  TicketFormValues,
  IOwnerUserDropDown,
} from "../../../shared/interfaces/ticketInterface";

const TicketForm = ({
  userData,
  owner = false,
  ownerData,
  creatorData,
}: {
  userData: {
    email: string;
    _id: string;
    nachname: string;
    vorname: string;
    logo: string;
  };
  owner: boolean;
  ownerData: IOwnerUserDropDown[];
  creatorData: IOwnerUserDropDown[];
}) => {
  // Initialize react-hook-form methods and validation
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    setError,
    reset,
    formState: { errors, isLoading },
  } = useForm<TicketFormValues>();

  const [loading, setLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [assignee, setAssignee] = useState("");
  const [creatorValue, setCreatorValue] = useState("");
  const [assigneeValue, setAssigneeValue] = useState("");
  const [creatorSearchValue, setCreatorSearchValue] = useState("");
  const [assigneeSearchValue, setAssigneeSearchValue] = useState("");
  const [showCreator, setShowCreator] = useState(false);
  const [showAssignee, setShowAssignee] = useState(false);
  const creatorRef = useRef<HTMLDivElement>(null);
  const assigneeRef = useRef<HTMLDivElement>(null);
  const [errorOnCreateEmail, setErrorOnCreatorEmail] = useState("");
  const placeholderTitle = "Tickettitle";
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        creatorRef.current &&
        !creatorRef.current.contains(event.target as Node)
      ) {
        setShowCreator(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [creatorRef]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        assigneeRef.current &&
        !assigneeRef.current.contains(event.target as Node)
      ) {
        setShowAssignee(false);
        setAssigneeSearchValue("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [assigneeRef]);
  // ! update form values
  useEffect(() => {
    if (userData?.email) setValue("creatorEmail", userData?.email);
  }, [userData]);
  useEffect(() => {
    setValue("creatorEmail", creatorValue);
  }, [creatorValue]);

  const handleTextAreaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setValue("textAsHtml", event.target.value);
  };
  // ! for file input
  const handleDelete = (fileIndex: number) => {
    const updatedFiles = uploadedFiles.filter(
      (_, index) => index !== fileIndex
    );
    setUploadedFiles(updatedFiles);
  };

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
        setLoading(false); // Stop the loading spinner after a delay
      }, 1000);
      return;
    } else {
      clearErrors("attachments");
    }

    const token = await getSanitationToken();
    if (!token) {
      setTimeout(() => {
        toast.custom(<Toast message={themeMessages?.InternalServerError} />);
        setLoading(false); // Stop the loading spinner after a delay
      }, 1000);
    }
    let successFiles: File[] = [];
    for (const file of files) {
      try {
        const response = await processFileService(file, token);

        if (response.status === 200) {
          successFiles.push(file);
          setUploadedFiles([...successFiles]);
        } else {
          toast.custom(<Toast message={response.message} />);
        }
      } catch (error) {
        console.error(`Failed to process file: ${file.name}`, error);
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    }
    setLoading(false);
  };
  useEffect(() => {
    setValue("attachments", uploadedFiles);
    setLoading(false);
    if (uploadedFiles.length !== 0)
      toast.custom(<Toast message={themeMessages?.Success} />);
  }, [uploadedFiles]);

  const onSubmit: SubmitHandler<TicketFormValues> = async (data) => {
    const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    const creatorEmailData = creatorValue;

    if (!creatorEmailData) {
      setErrorOnCreatorEmail(themeMessages.RequiredField);
      return;
    }

    if (!regex.test(creatorEmailData)) {
      setErrorOnCreatorEmail(themeMessages.EmailValidation);
      return;
    }
    if (!data.ticketSubject) {
      data.ticketSubject = placeholderTitle;
    }
    const inputData = { ...data, ...(assignee ? { ownerId: assignee } : {}) };
    const md = markdownit();
    const inputText = inputData.textAsHtml || "";
    const result = md.render(inputText);
    inputData.textAsHtml = result;

    const formData = new FormData();

    for (const [key, value] of Object.entries(inputData)) {
      if (key !== "attachments") {
        formData.append(key, value as string | Blob);
      }
    }
    if (data.attachments && data.attachments.length > 0) {
      data.attachments.forEach((file: File) => {
        formData.append("attachments", file);
      });
    }
    try {
      const res = await createTicketService(formData);

      if (res.status === 200) {
        toast.custom(<Toast message={themeMessages?.Success} />);
        reset();
        setAssignee("");
        setAssigneeValue("");
        setCreatorValue("");
        setErrorOnCreatorEmail("");
        setUploadedFiles([]);
        return true;
      } else {
        setErrorOnCreatorEmail("");
      }
    } catch (error: unknown) {
      setErrorOnCreatorEmail("");
      errorResponseApiHandler(error as AxiosError);
      return false;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="space-y-4" disabled={isLoading}>
        <div className="flex items-center justify-between w-full editicon">
        {!owner && <H1 text="Ticket erstellen" className="mb-6" />}
          {owner && <TextAreaUncontrolled
            rows={1}
            register={register("ticketSubject")}
            placeholder={placeholderTitle}
            className="py-1 text-4xl font-extrabold leading-[44px] text-color0E0E0E w-full"
            sx={{
              fontSize: "2.25rem",
              fontWeight: 800,
              lineHeight: "44px",
              color: "#0E0E0E",
            }}
          />}
          {owner &&
          <div className="flex items-center">
            <div className="mr-2 edit-svg">
              <PencilIcon color={themeColors?.colorD91A32} />
            </div>
          </div>
          }
        </div>
        <p className="interFonts text-color3C3C3C font-bold text-xl mb-8 leading-[26px]">
          Ticketdetails
        </p>
        <div className="relative">
        {!owner &&        <TextInput
          label="Title"
          register={register("ticketSubject", {
            required: themeMessages.RequiredField,
          })}
          error={!!errors.ticketSubject}
          errorMessage={errors?.ticketSubject?.message as string}
          fullWidth
          className="mb-4"
          InputLabelProps={{
            className: "!ml-1",
          }}
          sx={{
            "& .MuiFormLabel-root": {
              ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0,
              mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0,
              fontSize: "14px !important",
              fontWeight: 500,
              fontFamily: "Inter Tight",
              color: themeColors.color0E0E0E,
            },
            input: {
              ml: 0.5,
            },
          }}
        />}
          {!showCreator && (
            <TextInput
              onFocus={() => {
                if (userData._id !== undefined) {
                  setShowCreator(true);
                }
              }}
              label="Email"
              fullWidth
              value={creatorValue}
              onChange={(e) => {
                const inputValue = e && e.target && e.target.value;
                const creatorValue =
                  inputValue && inputValue.includes("||")
                    ? inputValue.split("||")[1]?.trim()
                    : inputValue;
                setCreatorValue(creatorValue);
              }}
              InputLabelProps={{
                className: "!ml-1",
                shrink: creatorValue ? true : undefined,
              }}
              sx={{
                "& .MuiFormLabel-root": {
                  ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0,
                  mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0,
                  fontSize: "14px !important",
                  fontWeight: 500,
                  fontFamily: "Inter Tight",
                  color: themeColors.color0E0E0E,
                },
                input: {
                  ml: 0.5,
                },
              }}
            />
          )}
          {showCreator && userData._id !== undefined && (
            <div ref={creatorRef}>
              <CustomizedAutocomplete
                options={
                  creatorValue
                    ? creatorData
                    : [
                        {
                          label:
                            userData?.nachname || userData?.vorname
                              ? `${userData?.nachname} ${userData?.vorname} || ${userData.email}`
                              : userData.email,

                          value: userData._id,
                          freeSolo: true,
                          userDetails: {
                            nachname: userData?.nachname,
                            vorname: userData?.vorname,
                            logo: userData?.logo,
                          },
                        },
                      ]
                }
                onChange={(e, value: any) => {
                  setCreatorValue(
                    value?.label && value.label.includes("||")
                      ? value.label.split("||")[1]?.trim()
                      : value?.label || value
                  );
                  setShowCreator(false);
                }}
                onInputChange={(e, value: any) => {
                  setCreatorValue(
                    value?.label && value.label.includes("||")
                      ? value.label.split("||")[1]?.trim()
                      : value?.label || value
                  );
                  setCreatorSearchValue(value);
                }}
                searchData={setCreatorSearchValue}
              />
            </div>
          )}
          {errorOnCreateEmail && (
            <p className="validationErr text-sm text-colorD91A32">
              {errorOnCreateEmail}
            </p>
          )}
        </div>
        {owner && (
          <div className="relative">
            {!showAssignee && (
              <TextInput
                onFocus={() => setShowAssignee(true)}
                label="Select Assignee"
                error={!!errors.creatorEmail}
                errorMessage={errors?.creatorEmail?.message as string}
                fullWidth
                value={assigneeValue}
                InputLabelProps={{
                  className: "!ml-1",
                  shrink: assigneeValue ? true : undefined,
                }}
                sx={{
                  "& .MuiFormLabel-root": {
                    ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0,
                    mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0,
                    fontSize: "14px !important",
                    fontWeight: 500,
                    fontFamily: "Inter Tight",
                    color: themeColors.color0E0E0E,
                  },
                  input: {
                    ml: 0.5,
                  },
                }}
              />
            )}
            {showAssignee && (
              <div ref={assigneeRef}>
                <CustomizedAutocomplete
                  options={
                    assigneeSearchValue
                      ? ownerData
                      : [
                          {
                            label: userData.email,
                            value: userData._id,
                            userDetails: {
                              nachname: userData?.nachname,
                              vorname: userData?.vorname,
                              logo: userData?.logo,
                            },
                          },
                        ]
                  }
                  onChange={(e, value: any) => {
                    setAssignee(value.value);
                    setAssigneeValue(value.label);
                    setShowAssignee(false);
                    setAssigneeSearchValue("");
                  }}
                  onInputChange={(e, value: any) => {
                    setAssignee(value.value);
                    setAssigneeValue(value.label);
                    setAssigneeSearchValue(value);
                  }}
                  searchData={setAssigneeSearchValue}
                />
              </div>
            )}
          </div>
        )}
        <TextInput
          label="Description"
          multiline
          rows={5}
          register={register("ticketDescription", {
            required: themeMessages.RequiredField,
          })}
          onChange={handleTextAreaChange}
          errorMessage={errors?.ticketDescription?.message as string}
        />
        <div className="mt-4"></div>
        <Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={6}
            xl={6}
            sx={{ pl: [0, 0, 0, 0], pr: [0, 0, 0, 0], mt: 4 }}
          >
            <p className="interFonts text-color3C3C3C font-bold text-xl mb-3 leading-[26px]">
              Anlagen
            </p>
            <FileUpload
              maxSize={1.5}
              acceptExtensions={["application/pdf"]}
              setFiles={handleSetFiles}
              loading={loading}
              colorClassName={themeColors.colorD91A32}
            />
          </Grid>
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
                {loading && <CircularProgress />}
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
        </Grid>
        {loading && <CircularProgress />}
        <ButtonSecondary text="Absenden" type="submit" classes="w-full" />
      </fieldset>
    </form>
  );
};

export default TicketForm;
