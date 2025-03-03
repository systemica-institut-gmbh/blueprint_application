"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { themeColors } from "constants/colorCodes";

// Dynamically import the BluePrintBreadCrumbs component with ssr: false
const BluePrintBreadCrumbs = dynamic(() => import("@blueprint/frontend/components/breadCrumbs/breadCrumbs"), { ssr: false });

/**
 * Breadcrumbs component to display a breadcrumb navigation trail.
 *
 * @param {Object} props - Component properties.
 * @param {(string | { href?: string; text: React.ReactNode | string })[]} props.breadcrumbs - Array of breadcrumb items, where each item can be a string or an object with optional href and text properties.
 * @returns {JSX.Element} The rendered Breadcrumbs component.
 */
const Breadcrumbs: React.FC<{ breadcrumbs: (string | { href?: string; text: React.ReactNode | string })[] }> = ({ breadcrumbs }) => {
  const mainRedirection = "/app/dashboard";

  const [hover, setHover] = useState({ home: false });

  // Define the initial breadcrumb item for navigation to the CMS page
  const mergedBreadCrumbs = [
    {
      href: mainRedirection,
      text: (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="dashboard"
          onMouseEnter={() => setHover({ ...hover, home: true })}
          onMouseLeave={() => setHover({ ...hover, home: false })}
        >
          <path
            d="M20.25 20.2501V10.8319C20.25 10.7274 20.2282 10.624 20.1859 10.5284C20.1436 10.4329 20.0818 10.3472 20.0045 10.2769L12.504 3.45799C12.3659 3.33248 12.186 3.26293 11.9995 3.26294C11.8129 3.26295 11.633 3.3325 11.4949 3.45803L3.99545 10.2769C3.91814 10.3472 3.85637 10.4329 3.8141 10.5284C3.77183 10.624 3.75 10.7273 3.75 10.8318V20.2501"
            stroke={hover.home ? themeColors.colorD91A32 : themeColors.color0E0E0E}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.249 20.2493V14.9993C14.249 14.8004 14.17 14.6096 14.0294 14.4689C13.8887 14.3283 13.6979 14.2493 13.499 14.2493H10.499C10.3001 14.2493 10.1093 14.3283 9.96869 14.4689C9.82804 14.6096 9.74902 14.8004 9.74902 14.9993V20.2493"
            stroke={themeColors.colorD91A32}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="xs:pt-24 sm:pt-0 pb-5">
      <BluePrintBreadCrumbs breadcrumbs={[...mergedBreadCrumbs, ...breadcrumbs]} />
    </div>
  );
};

export default Breadcrumbs;
