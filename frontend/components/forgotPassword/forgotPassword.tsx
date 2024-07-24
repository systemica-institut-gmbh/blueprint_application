import React, { useContext } from "react";
import { themeColors } from "../../constants/colorCodes";
import { themeInputSizes } from "../../constants/inputSizes";
import { themeMessages } from "@shared/constants";
import Button from "@blueprint/frontend/components/button/button";
import TextInput from "@blueprint/frontend/components/textInput/textInput";
import { useFormContext } from "@blueprint/frontend/components/hookForm/hookForm";
import { HeaderContext } from "context/header.context";
import { HookFormProvider } from "@blueprint/frontend/components/hookForm/hookForm";

/**
 * ForgotPassword component renders a form to reset the password.
 * It uses `react-hook-form` for form validation and submission.
 *
 * @component
 * @returns {JSX.Element} - The JSX representation of the ForgotPassword component.
 */
const ForgotPassword = () => {
  // Handle form submission for the ForgotPassword form
  const handleSubmit = (data: { [key: string]: string | number }) => {
    console.log("data forgot password==>", data);
    // Implement form submission logic here
  };

  return (
    <HookFormProvider onSubmit={handleSubmit}>
      <ForgotPasswordForm />
    </HookFormProvider>
  );
};

/**
 * ForgotPasswordForm component renders the actual form fields for resetting the password.
 * It includes email input and submit button and is wrapped with `HookFormProvider` for form context.
 *
 * @component
 * @returns {JSX.Element} - The JSX representation of the ForgotPasswordForm component.
 */
const ForgotPasswordForm = () => {
  try {
    // Get form methods and validation errors from HookFormProvider
    const {
      register,
      formState: { errors },
    } = useFormContext();

    // Access header dispatch context
    const { dispatch: HeaderDispatch } = useContext(HeaderContext) || {
      dispatch: () => {},
    };

    return (
      <div className="row w-full">
        <div className="col col-12">
          <TextInput
            label="Email"
            register={register("email", {
              required: themeMessages.RequiredField, // Error message if email is not provided
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, // Regex pattern for email validation
                message: themeMessages.EmailValidation, // Error message if email is invalid
              },
            })}
            error={!!errors.email} // Display error state based on validation
            errorMessage={errors?.email?.message as string} // Show specific error message
            fullWidth
            sx={{
              "& .MuiFormLabel-root": {
                ml: themeInputSizes.InputStyle === 1 ? 2.5 : 0, // Adjust margin based on input style
                mt: themeInputSizes.InputStyle === 1 ? 0.2 : 0, // Adjust margin based on input style
                fontSize: "14px !important",
                fontWeight: 500,
                fontFamily: "Inter Tight",
                color: themeColors.color0E0E0E, // Label color
              },
              "input": {
                ml: 0.5,
              },
            }}
            InputProps={{
              startAdornment: (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M8.99219 5.0625C10.0795 5.0625 10.9609 4.18106 10.9609 3.09375C10.9609 2.00644 10.0795 1.125 8.99219 1.125C7.90488 1.125 7.02344 2.00644 7.02344 3.09375C7.02344 4.18106 7.90488 5.0625 8.99219 5.0625Z"
                    stroke={errors?.email ? themeColors?.colorD91A32 : themeColors?.color0E0E0E} // Icon stroke color based on validation
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.8223 9.47215L13.2654 11.3724C13.4236 11.5306 13.6382 11.6195 13.862 11.6195C14.0858 11.6195 14.3004 11.5306 14.4586 11.3724C14.6169 11.2141 14.7058 10.9995 14.7058 10.7757C14.7058 10.552 14.6169 10.3373 14.4586 10.1791L11.6744 6.59938C11.544 6.4686 11.389 6.36489 11.2183 6.29421C11.0477 6.22353 10.8647 6.18726 10.68 6.1875H7.30503C7.12032 6.18726 6.93739 6.22352 6.76674 6.29421C6.59609 6.36489 6.4411 6.4686 6.31066 6.59938L3.52643 10.1791C3.44808 10.2575 3.38593 10.3505 3.34352 10.4528C3.30112 10.5552 3.2793 10.6649 3.2793 10.7757C3.2793 10.8865 3.30112 10.9963 3.34352 11.0986C3.38593 11.201 3.44808 11.294 3.52643 11.3724C3.60478 11.4507 3.69779 11.5129 3.80016 11.5553C3.90253 11.5977 4.01224 11.6195 4.12305 11.6195C4.23385 11.6195 4.34357 11.5977 4.44594 11.5553C4.54831 11.5129 4.64132 11.4507 4.71967 11.3724L7.16279 9.47215L5.21277 15.6311C5.1182 15.8339 5.10806 16.066 5.1846 16.2763C5.26114 16.4865 5.41807 16.6578 5.62088 16.7524C5.82369 16.8469 6.05576 16.8571 6.26605 16.7805C6.47633 16.704 6.64759 16.5471 6.74216 16.3443L8.99253 12.8025L11.2429 16.3443C11.3378 16.5466 11.509 16.7031 11.7191 16.7793C11.9292 16.8555 12.1609 16.8452 12.3634 16.7508C12.566 16.6564 12.7228 16.4854 12.7994 16.2755C12.8761 16.0656 12.8663 15.8338 12.7723 15.6311L10.8223 9.47215Z"
                    stroke={errors?.email ? themeColors?.colorD91A32 : themeColors?.color0E0E0E} // Icon stroke color based on validation
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            }}
          />
        </div>
        <div className="col col-12 mt-4">
          <Button type="submit" text="Passwort zurücksetzen" color="secondary" classes="w-full !font-semibold !text-md" />
        </div>
        <div className="col col-12">
          <p
            className="pt-3 text-color707070 hover:text-colorD91A32 text-sm font-normal cursor-pointer"
            onClick={() => {
              // Dispatch action to switch to the login menu
              HeaderDispatch({
                type: "HEADER",
                payload: { selectedMenu: 2 },
              });
            }}
          >
            Sie haben bereits ein Konto bei uns? Jetzt anmelden.
          </p>
        </div>
      </div>
    );
  } catch (error) {
    // Error thrown if component is not wrapped with HookFormProvider
    throw new Error("Wrap this component with HookFormProvider");
  }
};

export default ForgotPassword;
