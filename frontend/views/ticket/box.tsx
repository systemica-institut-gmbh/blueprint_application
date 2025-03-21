"use client";

import React, { ReactNode } from "react";
import { themeInputSizes } from "@blueprint/frontend/constants/inputSizes";

interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  className?: string;
  children?: ReactNode;
}

const Box = ({ title = "", className = "", children, ...rest }: BoxProps) => {
  return (
    <div
      className={`${className} border px-2 py-3 bg-white border-colorD6D8DC text-color3C3C3C ${themeInputSizes?.InputStyle === 2 ? "rounded-[4px]" : ""}`}
      {...rest}>
      {title}
      {children}
    </div>
  );
};

export default Box;
