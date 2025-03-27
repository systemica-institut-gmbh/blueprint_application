"use client";

import { useState } from "react";
import StepsIndicator from "views/testSignup/StepsIndicator";
import RenderStep from "views/testSignup/RenderStep";

const SignupPage = () => {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="bg-gray-50 min-h-screen w-full fixed inset-0 overflow-y-auto">
      <div className="max-w-3xl mx-auto py-12 px-4">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-semibold text-gray-900">
            Create Account
          </h1>
        </div>

        <StepsIndicator currentStep={currentStep} />

        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="p-6">
            <RenderStep
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
