import ClientHeader from "@/components/header/client-header";
import ClientFooter from "@/components/footer/client-footer";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const footerLinks = [
    {
      name: "About",
      subLinks: [
        { name: "Our Story", href: "/" },
        { name: "Careers", href: "/" },
        {
          name: "Brand Guidelines",
          href: "https://www.facebook.com/blueprintapp",
        },
      ],
    },
    {
      name: "Help",
      subLinks: [
        { name: "Support", href: "/" },
        {
          name: "Customer Service",
          href: "https://www.facebook.com/blueprintapp",
        },
        { name: "Contact Us", href: "/" },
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

  return (
    <>
      <ClientHeader
        logo="/logo.png"
        menus={[
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Submenu",
            groups: [
              {
                title: "Core Tools",
                items: [
                  { name: "Dashboard", href: "/" },
                  { name: "Workflow Automation", href: "/" },
                ],
              },
              {
                title: "Team Collaboration",
                items: [
                  { name: "Messaging", href: "/" },
                  { name: "File Sharing", href: "/" },
                ],
              },
              {
                title: "Insights & Reporting",
                items: [
                  { name: "Analytics", href: "/" },
                  { name: "Reports", href: "/" },
                ],
              },
              {
                title: "About Us",
                items: [
                  { name: "Our Mission", href: "/" },
                  { name: "Careers", href: "/" },
                ],
              },
              {
                title: "News & Media",
                items: [
                  { name: "Blog", href: "/" },
                  { name: "Press Kit", href: "/" },
                ],
              },
            ],
          },
          {
            name: "Custom Submenu",
            content: (
              <div className="relative group">
                <div className="py-2 outline-none text-base font-medium">
                  Custom menu
                </div>

                <div className="w-48 bg-white group-hover:block font-normal text-sm">
                  <ul className="flex flex-col">
                    <li className="py-2 hover:text-primary">
                      <a href="#item1" className="text-muted-foreground">
                        Submenu Item 1
                      </a>
                    </li>
                    <li className="py-2 hover:text-primary">
                      <a href="#item2" className="text-muted-foreground">
                        Submenu Item 2
                      </a>
                    </li>
                    <li className="py-2 hover:text-primary">
                      <a href="#item3" className="text-muted-foreground">
                        Submenu Item 3
                      </a>
                    </li>
                    <li className="py-2 hover:text-primary">
                      <a href="#item4" className="text-muted-foreground">
                        Submenu Item 4
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            ),
          },
          {
            name: "Anmelden",
            href: "/auth",
            mobileOnly: true
          },
        ]}
      />
      {children}
      <ClientFooter footerLinks={footerLinks} />
    </>
  );
}
