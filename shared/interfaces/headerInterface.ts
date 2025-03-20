import React, { ReactNode } from "react";

export interface SubMenuContent {
  items?:
    | { href: string; text: string; subText?: string; img?: string }[]
    | null;
  customMenu?: ReactNode | null;
}

export interface PageLinks {
  text: string;
  href: string;
  subMenuContent?: SubMenuContent | null;
}

export interface FlyoutMenusProps {
  visibleIndex: number | null;
  isAnimating: boolean;
  isLeaving: boolean;
  handleMouseLeave: (event: React.MouseEvent) => void;
  submenuRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}
