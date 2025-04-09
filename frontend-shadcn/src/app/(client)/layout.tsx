import ClientHeader from "@blueprint/frontend/header/client-header";
import H4 from "@blueprint/frontend/typography/h4";
import ClientFooter from "@blueprint/frontend/footer/client-footer";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ClientHeader
        logo={<H4>Blueprint</H4>}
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
      <ClientFooter
        links={[
          { name: "General Terms and Conditions", href: "/" },
          { name: "Imprint", href: "/" },
        ]}
      />
    </>
  );
}
