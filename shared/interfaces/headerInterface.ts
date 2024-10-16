import { ReactNode } from "react";

export interface SubMenuContent {
  items?: { href: string; text: string; subText?: string; img?: string }[] | null;
  customMenu?: ReactNode | null;
}

export interface PageLinks {
  text: string;
  href: string;
  subMenuContent?: SubMenuContent | null;
}

export interface FlyoutMenusProps {
  pageLinks: PageLinks[];
  isVisibleMenu: boolean;
  setIsVisibleMenu: React.Dispatch<React.SetStateAction<boolean>>;
  submenuRef: React.RefObject<HTMLDivElement>;
}
