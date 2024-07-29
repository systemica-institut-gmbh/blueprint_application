import React, { FC, TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  rows?: number;
  value: string;
  placeholder: string;
  className?: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Textarea: FC<TextareaProps> = ({ rows = 4, value, placeholder, onChange, className = "", ...rest }) => {
  return (
    <textarea rows={rows} value={value} placeholder={placeholder} className={`interFonts w-full outline-none ${className}`} onChange={onChange} {...rest} />
  );
};

export default Textarea;
