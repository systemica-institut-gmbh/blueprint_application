import { PageLinks } from "@blueprint/shared/interfaces/headerInterface";
import {
  headerPageLinks as bluePrintHeaderPageLinks,
  footerPageLinks as bluePrintFooterPageLinks,
} from "../../blueprint/frontend/constants/pageLinks";

export const headerPageLinks: PageLinks[] = [
  ...((bluePrintHeaderPageLinks || []) as PageLinks[]),
  {
    text: "subMenu",
    href: "/n/subMenu",
    subMenuContent: {
      items: [
        {
          href: "/",
          text: "Model A",
          subText: "Order",
          img: "/testsubmenu1.png",
        },
        {
          href: "/",
          text: "Model B",
          subText: "Learn",
          img: "/testsubmenu2.png",
        },
      ],
    },
  },
  {
    text: "Custom Submenu",
    href: "/n/custom",
    subMenuContent: {
      customMenu: (
        <div className="relative group">
          <div className="py-2 outline-none text-xl text-color0E0E0E font-semibold">
            Custom HTML Menu
          </div>
          <div className="py-2 outline-none text-lg text-color3C3C3C font-medium">
            Menu Item
          </div>

          <div className="w-48 bg-white group-hover:block text-color707070 font-normal">
            <ul className="flex flex-col">
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item1" className="text-gray-700">
                  Submenu Item 1
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item2" className="text-gray-700">
                  Submenu Item 2
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item3" className="text-gray-700">
                  Submenu Item 3
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item4" className="text-gray-700">
                  Submenu Item 4
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item5" className="text-gray-700">
                  Submenu Item 5
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item6" className="text-gray-700">
                  Submenu Item 6
                </a>
              </li>
              <li className="py-2 hover:text-colorD91A32">
                <a href="#item7" className="text-gray-700">
                  Submenu Item 7
                </a>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  },
];

export const footerPageLinks: { text: string; href: string }[] = [
  ...((bluePrintFooterPageLinks || []) as { text: string; href: string }[]),
];
