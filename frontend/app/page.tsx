"use client";

import React from "react";
import Image from "next/image";
import { Layout } from "components/layout/layout";

/**
 * Landing component that displays the landing page content within the Layout component.
 *
 * This component sets up a structured landing page with a logo, a main message, a secondary message, and company information.
 *
 * @returns {JSX.Element} The rendered landing page with the Layout component and various sections.
 */
export default function Landing(): JSX.Element {
    return (
        <Layout>
            <div className="flex flex-col items-center xs:my-16 sm:my-32 xs:mx-10 sm:mx-10 md:mx-10 lg:mx-0">
                {/* Logo section */}
                <div>
                    <Image src="/logo.png" alt="Logo" width={390} height={170} />
                </div>

                {/* Main message section */}
                <div className="lg:w-[638px] xs:mt-8 sm:mt-16">
                    <p className="text-color0E0E0E text-C32 font-semibold text-center leading-[38.72px]">
                        Ich bin ein Slogan.
                    </p>
                </div>

                {/* Secondary message section */}
                <div className="lg:w-[396px] xs:mt-4 sm:mt-8">
                    <p className="text-color3C3C3C text-lg text-center font-medium leading-[21.78px]">
                        Unsere Webpräsenz wird derzeit überarbeitet. Wir freuen uns, Sie bald auf unserem neuen Webangebot begrüßen
                        zu dürfen.
                    </p>
                </div>

                {/* Company information section */}
                <div className="lg:w-[518px] xs:mt-4 sm:mt-14">
                    <p className="text-color707070 text-sm text-center font-normal leading-[16.94px]">
                        Ich bin ein Impressum.
                    </p>
                </div>
            </div>
        </Layout>
    );
}