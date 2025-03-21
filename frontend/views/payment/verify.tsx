"use client";

import React, { useState } from "react";
import Image from "next/image";
import CheckBox from "@blueprint/frontend/components/checkBox/checkBox";

export default function Verify() {
  const [rememberDevice, setRememberDevice] = useState(false);

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-md p-8 mx-4 bg-white border border-gray-200 shadow transition-all duration-300 hover:shadow-lg">
        {/* Logo section */}
        <div className="flex justify-center mb-6">
          <Image src="/logo.png" alt="Logo" width={120} height={40} />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-color3C3C3C text-center mb-4 interFonts">
          2-Step Verification
        </h1>

        {/* Subtitle */}
        <p className="text-color707070 text-center mb-8 interFonts">
          This extra step confirms it's really you making the payment
        </p>

        {/* User email/info */}
        <div className="flex items-center p-3 mb-8 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-colorD91A32 rounded-full flex items-center justify-center text-white font-bold mr-3">
            {/* User initial or icon */}
            <span>U</span>
          </div>
          <div className="flex-grow">
            <p className="text-color3C3C3C font-medium">username@example.com</p>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        {/* Device verification illustration */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-48 bg-gray-100 rounded-xl border-2 border-gray-200 flex items-center justify-center">
            <div className="w-24 h-36 bg-white rounded-lg flex flex-col p-2">
              <div className="w-full h-2 bg-gray-200 rounded mb-2"></div>
              <div className="w-3/4 h-2 bg-gray-200 rounded mb-4"></div>
              <div className="w-full h-8 bg-gray-200 rounded mb-2"></div>
              <div className="flex justify-between">
                <div className="w-8 h-4 bg-gray-200 rounded"></div>
                <div className="w-8 h-4 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <h2 className="text-xl font-semibold text-color3C3C3C mb-2 interFonts">
          Open the Authentication App
        </h2>

        <p className="text-color707070 mb-6 interFonts">
          We've sent a verification code to your authentication app. Enter the
          code below to complete your payment.
        </p>

        {/* Remember device checkbox */}
        <div className="flex items-center mb-6">
          {/* <input
            type="checkbox"
            id="remember"
            checked={rememberDevice}
            onChange={() => setRememberDevice(!rememberDevice)}
            className="w-4 h-4 text-colorD91A32 border-gray-300 rounded focus:ring-colorD91A32"
          /> */}
          <CheckBox
            checked={rememberDevice}
            onChange={() => setRememberDevice(!rememberDevice)}
          >
            Don't ask again on this device
          </CheckBox>
          {/* <label
            htmlFor="remember"
            className="ml-2 text-color707070 interFonts"
          >
            Don't ask again on this device
          </label> */}
        </div>

        {/* Actions */}
        {/* <div className="flex flex-row gap-3">
          <button className="w-full py-3 bg-colorD91A32 text-white font-medium hover:bg-opacity-90 transition-all duration-300 interFonts">
            Verify Payment
          </button>
          <button className="w-full py-3 border border-colorD91A32 bg-white text-colorD91A32 font-medium text-center interFonts">
            More options
          </button>
        </div> */}
      </div>
    </div>
  );
}
