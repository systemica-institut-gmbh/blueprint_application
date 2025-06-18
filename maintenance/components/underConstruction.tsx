"use client";

import Image from "next/image";
import React from "react";

/**
 * UnderConstruction component that displays a message indicating that the site is under maintenance.
 *
 * This component provides a structured message with a logo and relevant information.
 *
 * @returns {JSX.Element} The rendered under-construction page.
 */
export default function UnderConstruction(): JSX.Element {
  return (
    <div className="flex flex-col items-center xs:my-16 sm:my-32 xs:mx-10 sm:mx-10 md:mx-10 lg:mx-0">
      {/* Logo section */}
      <div>
        <Image src="/logo.png" alt="Logo" width={390} height={170} />
      </div>

      {/* Main message section */}
      <div className="lg:w-[638px] xs:mt-8 sm:mt-16">
        <p className="text-color0E0E0E text-C28 font-semibold text-center leading-[38.72px]">
          Unsere Website wird derzeit gewartet. Wir sind bald zurück mit einer
          verbesserten Erfahrung!
        </p>
      </div>
    </div>
  );
}
