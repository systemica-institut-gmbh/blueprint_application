import { PageLinks } from "@shared/interfaces/headerInterface";

export const headerPageLinks: PageLinks[] = [
  {
    text: "subMenu",
    href: "/n/subMenu",
    subMenuContent: {
      items: [
        { href: "/", text: "Model A", subText: "Order", img: "/testsubmenu1.png" },
        { href: "/", text: "Model B", subText: "Learn", img: "/testsubmenu2.png" },
      ],
    },
  },
  {
    text: "Custom Submenu",
    href: "/n/custom",
    subMenuContent: {
      customMenu: <div>Custom HTML/JSX Content for submenu</div>,
    },
  },
];

export const footerPageLinks: { text: string; href: string }[] = [
  {
    text: "Aktuelles",
    href: "/aktuelles",
  },
];
