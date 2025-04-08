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
            items: [
              {
                name: "Link 1",
                href: "/",
              },
            ],
          },
          {
            name: "Custom Submenu",
            content: (
              <div className="w-40">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Explicabo, at!
              </div>
            ),
          },
        ]}
      />
      {children}
      <ClientFooter
        links={[
          { name: "Link 1", href: "/" },
          { name: "Link 2", href: "/" },
          { name: "Link 3", href: "/" },
        ]}
      />
    </>
  );
}
