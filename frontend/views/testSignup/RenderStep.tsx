import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import ButtonSecondary from "@blueprint/frontend/components/button/buttonSecondary";
import CustomSwitch from "@blueprint/frontend/components/switch/switch";
import SingleDatePicker from "@blueprint/frontend/components/datePicker/singleDatePicker";
import dayjs from "dayjs";
import TextArea from "@blueprint/frontend/components/textArea/textArea";

type TAuthMethod = "password" | "passkey" | "totp";

interface SignupFormValues {
  title: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  email: string;
  password: string;
  passwordConfirmation: string;
  recoveryPhrase: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  useAlternativeAuth: boolean;
  authMethod: TAuthMethod;
  authMethodError?: string;
  recoveryPhraseLength: string;
}

const CheckIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const RenderStep = ({
  currentStep,
  setCurrentStep,
}: {
  currentStep: number;
  setCurrentStep: (step: number) => void;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedAuthMethod, setSelectedAuthMethod] =
    useState<TAuthMethod>("password");
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    formState: { errors, isLoading },
  } = useForm<SignupFormValues>({
    defaultValues: {
      birthDate: null,
      useAlternativeAuth: false,
      authMethod: "password",
      termsAccepted: false,
      privacyAccepted: false,
      recoveryPhraseLength: "12",
    },
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    console.log(data);
  };

  switch (currentStep) {
    case 1:
      return (
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Personal Information
          </h2>
          <fieldset className="space-y-5" disabled={isLoading}>
            <div className="w-full">
              <TextInput
                type="text"
                label="Title"
                fullWidth
                register={register("title")}
                error={!!errors.title}
                errorMessage={errors?.title?.message as string}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="w-full">
                <TextInput
                  type="text"
                  label="First Name"
                  fullWidth
                  required
                  register={register("firstName", {
                    required: "First name is required",
                  })}
                  error={!!errors.firstName}
                  errorMessage={errors?.firstName?.message as string}
                />
              </div>
              <div className="w-full">
                <TextInput
                  type="text"
                  label="Last Name"
                  fullWidth
                  required
                  register={register("lastName", {
                    required: "Last name is required",
                  })}
                  error={!!errors.lastName}
                  errorMessage={errors?.lastName?.message as string}
                />
              </div>
            </div>
            <div className="w-full">
              <SingleDatePicker
                label="Birth Date"
                value={getValues("birthDate")}
                onDateChange={(date) => {
                  setValue("birthDate", date);
                  trigger("birthDate");
                }}
                maxDate={dayjs()}
                error={!!errors.birthDate}
                errorMessage={errors?.birthDate?.message as string}
                register={register("birthDate", {
                  required: "Birth date is required",
                })}
              />
            </div>
            <div className="pt-4">
              <ButtonSecondary
                text="Next"
                onClick={() => {
                  trigger(["title", "firstName", "lastName", "birthDate"]).then(
                    (isValid) => {
                      if (isValid) {
                        setCurrentStep(2);
                      }
                    }
                  );
                }}
                classes="w-full sm:w-auto"
              />
            </div>
          </fieldset>
        </div>
      );

    case 2:
      return (
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Account Setup
          </h2>
          <fieldset className="space-y-5" disabled={isLoading}>
            <TextInput
              type="email"
              label="Email"
              fullWidth
              required
              register={register("email", {
                required: "Required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              error={!!errors.email}
              errorMessage={errors?.email?.message as string}
            />
            {/* Selected Auth Method */}
            <div>
              {/* Password */}
              {selectedAuthMethod === "password" && (
                <div className="space-y-5">
                  <TextInput
                    type={showPassword ? "text" : "password"}
                    label="Password"
                    fullWidth
                    required
                    register={register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                      pattern: {
                        value:
                          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                        message:
                          "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
                      },
                    })}
                    error={!!errors.password}
                    errorMessage={errors?.password?.message as string}
                  />

                  <TextInput
                    type={showPassword ? "text" : "password"}
                    label="Confirm Password"
                    fullWidth
                    required
                    register={register("passwordConfirmation", {
                      required: "Please confirm your password",
                      validate: (value) =>
                        value === getValues("password") ||
                        "Passwords do not match",
                    })}
                    error={!!errors.passwordConfirmation}
                    errorMessage={
                      errors?.passwordConfirmation?.message as string
                    }
                  />

                  <div className="flex items-center space-x-2">
                    <CustomSwitch
                      title="Show Password"
                      checked={showPassword}
                      onChange={(e) => setShowPassword(e.target.checked)}
                    />
                    <span className="text-sm text-gray-500">Show password</span>
                  </div>

                  <div className="text-xs text-gray-500 space-y-1">
                    <p>Password must contain:</p>
                    <ul className="list-disc pl-4 space-y-0.5">
                      <li>At least 8 characters</li>
                      <li>One uppercase letter</li>
                      <li>One lowercase letter</li>
                      <li>One number</li>
                      <li>One special character (@$!%*?&)</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Passkey */}
              {selectedAuthMethod === "passkey" && (
                <div className="space-y-5">
                  <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-[#D91A32]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium mb-2">Setup Passkey</h3>
                    <p className="text-gray-600 mb-4">
                      Create a passkey to securely sign in without a password
                    </p>
                    <ButtonSecondary
                      text="Register Passkey"
                      onClick={() => {
                        /* Handle passkey registration */
                      }}
                      classes="w-full sm:w-auto mx-auto"
                    />
                  </div>
                </div>
              )}

              {/* TOTP */}
              {selectedAuthMethod === "totp" && (
                <div className="space-y-5">
                  <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-[#D91A32]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium mb-2">
                      Setup TOTP Authentication
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Scan the QR code with your authenticator app
                    </p>
                    <div className="bg-white p-4 w-48 h-48 mx-auto mb-4 rounded-lg">
                      <div className="w-full h-full border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
                        <span className="text-gray-400">QR Code</span>
                      </div>
                    </div>
                    <TextInput
                      type="text"
                      label="Enter verification code"
                      fullWidth
                      required
                    />
                  </div>
                </div>
              )}
            </div>
            {/* AUTH METHOD */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 font-medium mb-3">
                Select Authentication Method
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "password", label: "Password" },
                  { id: "passkey", label: "Passkey" },
                  { id: "totp", label: "TOTP" },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    className={`relative w-full flex items-center justify-center gap-2 px-4 py-3 border rounded-md transition-all
                        ${
                          selectedAuthMethod === method.id
                            ? "border-[#D91A32] bg-red-50 text-[#D91A32]"
                            : "border-gray-300 hover:bg-gray-100"
                        }`}
                    onClick={() => {
                      setSelectedAuthMethod(
                        method.id as "password" | "passkey" | "totp"
                      );
                      setValue(
                        "authMethod",
                        method.id as "password" | "passkey" | "totp"
                      );
                      setValue("authMethodError", undefined);
                    }}
                  >
                    <span className="font-medium">{method.label}</span>
                    {selectedAuthMethod === method.id && (
                      <span className="absolute top-2 right-2 text-[#D91A32]">
                        <CheckIcon />
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {errors.authMethodError && (
                <p className="mt-2 text-sm text-[#D91A32]">
                  {errors.authMethodError.message}
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <ButtonSecondary
                text="Back"
                onClick={() => setCurrentStep(1)}
                classes="w-full sm:w-auto"
              />
              <ButtonSecondary
                text="Next"
                onClick={() => {
                  if (!selectedAuthMethod) {
                    setValue(
                      "authMethodError",
                      "Please select an authentication method"
                    );
                    trigger("authMethodError");
                    return;
                  }
                  trigger(["email", "authMethod"]).then((isValid) => {
                    if (isValid) {
                      setCurrentStep(3);
                    }
                  });
                }}
                classes="w-full sm:w-auto"
              />
            </div>
          </fieldset>
        </div>
      );

    case 3:
      return (
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Recovery Setup
          </h2>
          <fieldset className="space-y-5" disabled={isLoading}>
            {/* Recovery Phrase Length */}
            <div>
              <p className="text-sm text-gray-700 font-medium mb-3">
                Recovery Phrase Length
              </p>
              <div className="grid grid-cols-6 gap-4">
                {[
                  { value: "12", label: "12 Words" },
                  { value: "16", label: "16 Words" },
                  { value: "18", label: "18 Words" },
                  { value: "24", label: "24 Words" },
                  { value: "32", label: "32 Words" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`relative w-full flex items-center justify-center gap-2 px-3 py-2 border rounded-md transition-all
                        ${
                          getValues("recoveryPhraseLength") === option.value
                            ? "border-[#D91A32] bg-red-50 text-[#D91A32]"
                            : "border-gray-300 hover:bg-gray-100"
                        }`}
                    onClick={() => {
                      setValue("recoveryPhraseLength", option.value);
                      trigger("recoveryPhraseLength");
                    }}
                  >
                    <span className="font-medium text-sm">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recovery Phrase */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Recovery Phrase
              </label>
              <TextArea
                rows={4}
                placeholder="Enter or generate your recovery phrase..."
                register={register("recoveryPhrase", {
                  required: "Recovery phrase is required",
                })}
                errorMessage={errors?.recoveryPhrase?.message as string}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            <ButtonSecondary
              text="Generate Recovery Phrase"
              onClick={() => {}}
              classes="w-full mb-4"
            />

            <div className="flex gap-3 pt-4">
              <ButtonSecondary
                text="Back"
                onClick={() => setCurrentStep(2)}
                classes="w-full sm:w-auto"
              />
              <ButtonSecondary
                text="Next"
                onClick={() => {
                  trigger(["recoveryPhrase", "recoveryPhraseLength"]).then(
                    (isValid) => {
                      if (isValid) {
                        setCurrentStep(4);
                      }
                    }
                  );
                }}
                classes="w-full sm:w-auto"
              />
            </div>
          </fieldset>
        </div>
      );

    case 4:
      return (
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-6">
            Terms & Conditions
          </h2>
          <fieldset className="space-y-5" disabled={isLoading}>
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="space-y-4">
                  <div>
                    <div className="flex gap-x-2 items-center">
                      <CustomSwitch
                        {...register("termsAccepted", {
                          required: "You must accept the Terms and Conditions",
                        })}
                        title="Terms and Conditions"
                        checked={getValues("termsAccepted")}
                        onChange={(e) => {
                          setValue("termsAccepted", e.target.checked);
                          trigger("termsAccepted");
                        }}
                      />
                      <span className="text-sm font-medium">
                        General Terms and Conditions*
                      </span>
                    </div>
                    {errors.termsAccepted && (
                      <p className="mt-1 text-sm text-[#D91A32]">
                        {errors.termsAccepted.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex gap-x-2 items-center">
                      <CustomSwitch
                        {...register("privacyAccepted", {
                          required: "You must accept the Privacy Policy",
                        })}
                        title="Privacy Policy"
                        checked={getValues("privacyAccepted")}
                        onChange={(e) => {
                          setValue("privacyAccepted", e.target.checked);
                          trigger("privacyAccepted");
                        }}
                      />
                      <span className="text-sm font-medium">
                        Data Privacy Policy*
                      </span>
                    </div>
                    {errors.privacyAccepted && (
                      <p className="mt-1 text-sm text-[#D91A32]">
                        {errors.privacyAccepted.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <ButtonSecondary
                  text="Back"
                  onClick={() => setCurrentStep(3)}
                  classes="w-full sm:w-auto"
                />
                <ButtonSecondary
                  text="Register"
                  onClick={() => {
                    trigger(["termsAccepted", "privacyAccepted"]).then(
                      (isValid) => {
                        if (isValid) {
                          handleSubmit(onSubmit)();
                        }
                      }
                    );
                  }}
                  classes="w-full sm:w-auto"
                />
              </div>
            </div>
          </fieldset>
        </div>
      );

    default:
      return null;
  }
};

export default RenderStep;
