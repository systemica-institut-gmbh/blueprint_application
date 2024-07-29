import React from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  color: string;
}

export const SettingsIcon: React.FC<IconProps> = ({ color, ...rest }) => (
  <svg width="22" height="22" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
    <path
      d="M8 11C9.65685 11 11 9.65685 11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8C5 9.65685 6.34315 11 8 11Z"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.4787 4.06785C11.6389 4.20962 11.7902 4.36098 11.932 4.5211L13.6397 4.76495C13.9166 5.24717 14.1301 5.76311 14.2749 6.3L13.2402 7.67949C13.2402 7.67949 13.2532 8.10696 13.2403 8.32041L14.2753 9.70032C14.1302 10.2371 13.9163 10.7529 13.6391 11.2349L11.932 11.4788C11.932 11.4788 11.6389 11.7902 11.4788 11.932L11.235 13.6397C10.7528 13.9166 10.2368 14.1301 9.69994 14.2749L8.32054 13.2403C8.10707 13.2532 7.89301 13.2532 7.67954 13.2403L6.29962 14.2753C5.76283 14.1302 5.24703 13.9163 4.765 13.6391L4.5212 11.9321C4.36108 11.7903 4.20971 11.639 4.06794 11.4788L2.36029 11.235C2.08337 10.7528 1.86986 10.2368 1.72506 9.69994L2.75971 8.32046C2.75971 8.32046 2.7467 7.89299 2.75967 7.67954L1.72461 6.29962C1.86977 5.76283 2.08363 5.24702 2.36088 4.765L4.06785 4.5212C4.20962 4.36108 4.36098 4.20971 4.5211 4.06794L4.76495 2.36029C5.24717 2.08337 5.76311 1.86986 6.3 1.72506L7.6794 2.75968C7.89288 2.7467 8.10694 2.7467 8.32041 2.75967L9.70032 1.72461C10.2371 1.86977 10.7529 2.08363 11.2349 2.36088L11.4787 4.06785Z"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CancelIcon: React.FC<IconProps> = ({ color, ...rest }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
    <path d="M17.875 4.125L4.125 17.875" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17.875 17.875L4.125 4.125" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PencilIcon: React.FC<IconProps> = ({ color, ...rest }) => {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <path
        d="M5.25 11.8125H2.625C2.50897 11.8125 2.39769 11.7664 2.31564 11.6844C2.23359 11.6023 2.1875 11.491 2.1875 11.375V8.93121C2.1875 8.87376 2.19882 8.81687 2.2208 8.76379C2.24279 8.71071 2.27502 8.66248 2.31564 8.62185L8.87814 2.05935C8.96019 1.97731 9.07147 1.93121 9.1875 1.93121C9.30353 1.93121 9.41481 1.97731 9.49686 2.05935L11.9406 4.50314C12.0227 4.58518 12.0688 4.69646 12.0688 4.81249C12.0688 4.92853 12.0227 5.03981 11.9406 5.12185L5.25 11.8125Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M7.4375 3.5L10.5 6.5625" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.812 11.8125H5.24951L2.21484 8.77783" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const LogoutIcon: React.FC<IconProps> = ({ color, ...rest }) => {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <path d="M5.12402 5.375L2.49971 8L5.12402 10.625" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 8H2.50184" stroke={color} strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M9.5 13.5H13C13.1326 13.5 13.2598 13.4473 13.3536 13.3536C13.4473 13.2598 13.5 13.1326 13.5 13V3C13.5 2.86739 13.4473 2.74021 13.3536 2.64645C13.2598 2.55268 13.1326 2.5 13 2.5H9.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
