const StepsIndicator = ({ currentStep }: { currentStep: number }) => {
  const steps = [
    { number: 1, title: "Personal" },
    { number: 2, title: "Account" },
    { number: 3, title: "Recovery" },
    { number: 4, title: "Terms" },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto mb-12">
      <div className="flex justify-between items-center relative">
        <div className="absolute left-0 right-0 top-1/3 h-[2px] bg-gray-100 -z-1" />

        {steps.map((step) => (
          <div
            key={step.number}
            className={`relative flex flex-col ${
              step.title === "Personal"
                ? "items-start"
                : step.title === "Complete"
                  ? "items-end"
                  : "items-center"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                currentStep >= step.number
                  ? "bg-[#D91A32] text-white"
                  : "bg-white border-2 border-gray-200 text-gray-400"
              }`}
            >
              {currentStep > step.number ? (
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
              ) : (
                <span className="text-sm">{step.number}</span>
              )}
            </div>
            <span
              className={`mt-2 text-xs font-medium transition-colors duration-300 ${
                currentStep >= step.number ? "text-[#D91A32]" : "text-gray-400"
              }`}
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepsIndicator;
