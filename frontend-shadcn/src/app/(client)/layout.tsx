import ClientHeader from "@/components/header/client-header";
import H4 from "@/components/typography/h4";
import ClientFooter from "@/components/footer/client-footer";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const footerLinks = [
    {
      name: "About",
      subLinks: [
        { name: "Our Story", href: "https://www.facebook.com/blueprintapp" },
        { name: "Careers", href: "https://www.facebook.com/blueprintapp" },
        {
          name: "Brand Guidelines",
          href: "https://www.facebook.com/blueprintapp",
        },
      ],
    },
    {
      name: "Help",
      subLinks: [
        { name: "Support", href: "https://www.facebook.com/blueprintapp" },
        {
          name: "Customer Service",
          href: "https://www.facebook.com/blueprintapp",
        },
        { name: "Contact Us", href: "https://www.facebook.com/blueprintapp" },
      ],
    },
    {
      name: "Terms and Policies",
      subLinks: [
        {
          name: "Terms of Service",
          href: "https://www.facebook.com/blueprintapp",
        },
        {
          name: "Privacy Policy",
          href: "https://www.facebook.com/blueprintapp",
        },
        {
          name: "Cookie Policy",
          href: "https://www.facebook.com/blueprintapp",
        },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: "https://www.facebook.com/blueprintapp" },
    { icon: <Instagram />, href: "https://www.instagram.com/blueprintapp" },
    { icon: <Twitter />, href: "https://www.twitter.com/blueprintapp" },
  ];
  return (
    <>
      <ClientHeader
        logo={<H4 className="text-black dark:text-white">Blueprint</H4>}
        menus={[
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Submenu",
            groups: [
              {
                title: "Group 1",
                items: [
                  {
                    name: "Link 1",
                    href: "/",
                  },
                  {
                    name: "Link 2",
                    href: "/",
                  },
                ],
              },
              {
                title: "Group 2",
                items: [
                  {
                    name: "Link 1",
                    href: "/",
                  },
                  {
                    name: "Link 2",
                    href: "/",
                  },
                ],
              },
              {
                title: "Group 3",
                items: [
                  {
                    name: "Link 1",
                    href: "/",
                  },
                  {
                    name: "Link 2",
                    href: "/",
                  },
                ],
              },
              {
                title: "Group 4",
                items: [
                  {
                    name: "Link 1",
                    href: "/",
                  },
                  {
                    name: "Link 2",
                    href: "/",
                  },
                ],
              },
            ],
          },
          {
            name: "Custom Submenu",
            content: (
              <div>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Explicabo, at!dfgdfg
              </div>
            ),
          },
        ]}
      />
      {children}
      <ClientFooter footerLinks={footerLinks} socialLinks={socialLinks} />
    </>
  );
}
