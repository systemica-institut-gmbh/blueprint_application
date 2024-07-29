// 2Fa.tsx
import { SubmitHandler, useForm, useFormContext } from "react-hook-form";
import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Box, Modal } from "@mui/material";
import Image from "next/image";
import { AxiosError } from "axios";
import { useRouter } from "next/router";
import { OTP, OTPNumKey } from "@main/shared/interfaces/contextInterface";
import { AuthContext } from "context/auth.context";
import axiosInstance from "utils/axiosInstance";
import { errorResponseApiHandler } from "utils/errorResponseApiHandler";
import { UserSettingValues } from "@main/shared/interfaces/userInterface";
import { themeInputSizes } from "constants/inputSizes";

const TwoFA = ({ tfaEnabled, setTfaEnabled }: { tfaEnabled: boolean; setTfaEnabled: (tfaEnabled: boolean) => void }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setRecoveryCodes([]);
  };
  const [recoveryCodes, setRecoveryCodes] = useState([]);

  // Use refs to reference each input field
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OTP>();

  const { dispatch: AuthDispatch, state: AuthState } = useContext(AuthContext) || {
    state: { userData: { email: "" } },
    dispatch: () => {},
  };

  const qrCodeImageUrl = (AuthState?.userData as { qrCodeImageUrl: string })?.qrCodeImageUrl;

  const focusNextInput = (index: number) => {
    if (index < inputRefs.length - 1) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value.length === 1) {
      focusNextInput(index);
    }
  };

  const onSubmit: SubmitHandler<OTP> = useCallback(async () => {
    try {
      const id = (AuthState?.userData as { _id: string })?._id;
      let response = null;
      if (tfaEnabled) {
        response = await axiosInstance.post("/totp/validateOtp", {
          id: id,
          otp: otp.join(""),
          isLogin: false,
        });
      } else {
        response = await axiosInstance.post("/totp/disable2FA", {
          id: id,
          status: false,
          otp: otp.join(""),
        });
      }

      if (response.status === 200) {
        if (!tfaEnabled) {
          setOpen(false);
        }
        const responseData = response.data.data;
        setRecoveryCodes(responseData.recoveryCodes);
        setTfaEnabled(responseData?.tfaEnabled);
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-token`, responseData?.token);
        localStorage.setItem(`${process?.env?.NEXT_PUBLIC_APP_NAME?.toLowerCase()}-user-data`, JSON.stringify(responseData));

        AuthDispatch({
          type: "LOGIN",
          payload: {
            isLoggedin: true,
            userData: responseData,
            roleData: responseData.roleId,
          },
        });
      }
    } catch (error) {
      errorResponseApiHandler(error as AxiosError, router);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp]);

  useEffect(() => {
    if (otp?.length === 6) {
      if (otp.every((val) => val !== "")) {
        handleSubmit(onSubmit)();
      }
    }
  }, [handleSubmit, onSubmit, otp]);

  const formContext = useFormContext<UserSettingValues>();
  if (!formContext) return null; // Early return if formContext is null

  const { register: formRegister } = formContext;

  return (
    <>
      <p className={`font-bold text-xl text-color0E0E0E interFonts pt-10 pb-6`}>2-Faktor-Authentifizierung</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="md:col-span-1">
          <label className="text-sm items-center flex">
            <input
              type="checkbox"
              className="accent-colorD91A32 mr-2 w-5 h-5"
              checked={tfaEnabled}
              {...formRegister("tfaEnabled")}
              onChange={(e) => {
                handleOpen();
                setTfaEnabled(e.target.checked);
              }}
            />
            <span className="text-color707070 text-base">{tfaEnabled ? "Deaktivieren" : "Aktivieren"}</span>
          </label>
        </div>
      </div>
      <Modal
        open={open}
        onClose={() => {
          handleClose();
          setTfaEnabled(!tfaEnabled);
        }}
      >
        <Box
          sx={{
            position: "absolute" as "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            border: 0,
            borderRadius: themeInputSizes.InputStyle === 1 ? "0" : "8px",
            outline: "none",
            width: [400, 500],
            p: [2, 4],
          }}
        >
          <div className="w-full">
            {recoveryCodes?.length === 0 && tfaEnabled && (
              <>
                <div className="col col-12">
                  <label className="text-xl font-medium items-center flex text-color0E0E0E">Aktivieren Sie die Zwei-Faktor-Authentifizierung</label>
                </div>
                <div className="col col-12 mt-4">
                  <label className="text-base font-medium items-center flex text-color707070">
                    Scannen Sie das Bild unten mit der Authentifizierungs-App auf Ihrem Telefon, um einen Code zu erhalten
                  </label>
                </div>
                <div className="row w-full mt-2">
                  <div className="col col-12 w-full flex justify-center">
                    <Image width={180} height={180} alt="qrcode" src={qrCodeImageUrl || ""} />
                  </div>
                </div>
              </>
            )}
            {recoveryCodes?.length > 0 && (
              <div className="w-full">
                <div className="col col-12">
                  <label className="text-xl font-medium items-center flex text-color0E0E0E">Wiederherstellungscodes für die Backup-Authentifizierung</label>
                </div>
                <div className="col col-12 mt-4">
                  <label className="text-base font-medium items-center flex text-color707070">
                    Dies ist ein Wiederherstellungscode. Bewahren Sie ihn an einem sicheren Ort auf, um ihn für den Fall zu verwenden, dass die primäre
                    Authentifizierungsmethode nicht verfügbar ist oder der Benutzer den Zugriff auf sein primäres Authentifizierungsgerät verliert
                  </label>
                </div>
                <div className="col col-12 mt-4">
                  {recoveryCodes?.map((code, i) => {
                    return (
                      <p key={i} className="font-medium text-lg text-color0E0E0E">
                        {code}
                      </p>
                    );
                  })}
                </div>
                <div className="row w-full flex ">
                  <div className="col col-6 items-end w-full text-right">
                    <button
                      type="button"
                      className={`h-[42px] text-PrimaryBtnTxtColor bg-PrimaryBtnColor hover:bg-PrimaryHoverBtnColor px-5 py-2 justify-center items-center inline-flex text-center text-md font-semibold mt-4 w-28 outline-none ${
                        themeInputSizes.InputStyle === 2 ? "rounded-md" : ""
                      } ${themeInputSizes.InputStyle === 2 ? "rounded-md" : ""}`}
                      onClick={() => {
                        handleClose();
                      }}
                    >
                      Bestätigen
                    </button>
                  </div>
                </div>
              </div>
            )}
            <form
              className="w-full"
              onSubmit={(e) => {
                e.stopPropagation(); // Prevent event bubbling to parent form
                handleSubmit(onSubmit)(e);
              }}
            >
              {recoveryCodes?.length === 0 && (
                <>
                  <>
                    <div className="col col-12 mt-6">
                      <label className="text-base font-medium items-center flex text-color707070">
                        {tfaEnabled ? "Geben Sie Ihren Code ein, um 2FA zu aktivieren" : "Geben Sie Ihren Code ein, um 2FA zu deaktivieren"}
                      </label>
                    </div>
                    <div className="flex w-full mt-4 xs:gap-2 sm:gap-5 justify-start mb-6">
                      {inputRefs.map((ref, index) => (
                        <input
                          key={index}
                          type="text"
                          className={`border ${
                            (errors as Record<string, boolean>)[`num${index + 1}`] ? "border-colorD91A32" : "border-colorD6D8DC"
                          } h-[48px] w-[54px] text-center interFonts font-medium text-lg outline-none ${themeInputSizes.InputStyle === 2 ? "rounded-md" : ""}`}
                          minLength={1}
                          maxLength={1}
                          min={0}
                          max={9}
                          {...register(`num${index + 1}` as OTPNumKey, {
                            required: true,
                          })}
                          onChange={(e) => {
                            const val = e.target?.value;
                            const parsedVal = parseInt(val);
                            if (!isNaN(parsedVal) && parsedVal >= 0 && parsedVal <= 9) {
                              setValue(`num${index + 1}` as keyof OTP, parsedVal, {
                                shouldValidate: true,
                              });
                              handleOtpChange(index, val);
                            } else {
                              setValue(`num${index + 1}` as keyof OTP, null, {
                                shouldValidate: true,
                              });
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Backspace" && index > 0) {
                              e.preventDefault(); // Prevent the default backspace behavior
                              setValue(`num${index + 1}` as keyof OTP, null, {
                                shouldValidate: true,
                              });
                              const currentInputRef = inputRefs[index];
                              const previousInputRef = inputRefs[index - 1];

                              if (currentInputRef && currentInputRef.current) {
                                currentInputRef.current.value = ""; // Clear the value of the current input field
                              }

                              if (previousInputRef && previousInputRef.current) {
                                previousInputRef.current.focus(); // Move focus to the previous input
                              }
                            }
                          }}
                          ref={ref} // Assign the ref to the input element
                        />
                      ))}
                    </div>
                  </>

                  <div className="row w-full flex justify-between">
                    <div className="col col-6">
                      <button
                        type="button"
                        className={`h-[42px] bg-SecondaryBtnColor hover:bg-SecondaryHoverBtnColor text-SecondaryBtnTxtColor px-5 py-2 justify-center items-center gap-2.5 inline-flex text-center  text-sm font-medium interFonts outline-none ${
                          themeInputSizes.InputStyle === 2 ? "rounded-md" : ""
                        } ${themeInputSizes.InputStyle === 2 ? "rounded-md" : ""}`}
                        onClick={() => {
                          handleClose();
                          setTfaEnabled(!tfaEnabled);
                        }}
                      >
                        Abbrechen
                      </button>
                    </div>
                    <div className="col col-6">
                      <button
                        type="submit"
                        className={`h-[42px] bg-PrimaryBtnColor hover:bg-PrimaryHoverBtnColor text-PrimaryBtnTxtColor px-5 py-2 justify-center items-center gap-2.5 inline-flex text-center  text-sm font-medium interFonts outline-none ${
                          themeInputSizes.InputStyle === 2 ? "rounded-md" : ""
                        } ${themeInputSizes.InputStyle === 2 ? "rounded-md" : ""}`}
                      >
                        Bestätigen
                      </button>
                    </div>
                  </div>
                </>
              )}
            </form>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default TwoFA;
