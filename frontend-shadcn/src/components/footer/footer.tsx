// WebFooter.tsx
import ClientFooter from "@blueprint/frontend/web/footer/footer"; 
import { cn } from "@/lib/utils";

interface WebFooterProps {
  footerLinks?: {
    name: string;
    subLinks?: {
      name: string;
      href: string;
    }[];
  }[][];
  copyright?: React.ReactNode;
  className?: string;
}

export default function WebFooter({ 
  footerLinks,
  copyright,
  className 
}: WebFooterProps) {
  
  // Default footer links
  const defaultFooterLinks = [
    [
      {
        name: "About",
        subLinks: [
          { name: "Our Story", href: "/" },
          {
            name: "Brand Guidelines",
            href: "https://www.facebook.com/blueprintapp",
          },
        ],
      },
      {
        name: "About",
        subLinks: [
          { name: "Our Story", href: "/" },
          { name: "Careers", href: "/" },
          {
            name: "Brand Guidelines",
            href: "https://www.facebook.com/blueprintapp",
          },
          { name: "Careers", href: "/" },
          {
            name: "Brand Guidelines",
            href: "https://www.facebook.com/blueprintapp",
          },
        ],
      },
    ],
    [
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
    ],
    [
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
      {
        name: "Legal",
        subLinks: [
          {
            name: "Impressum",
            href: "https://www.facebook.com/blueprintapp",
          },
          {
            name: "Allgemeine Geschäftsbedingungen für Dozierende",
            href: "https://www.facebook.com/blueprintapp",
          },
        ],
      },
    ],
  ];

  const defaultCopyright = (
    <>
      © {new Date().getFullYear()} Blueprint application
      Hausverwaltungsgesellschaft mbH. All rights reserved.
    </>
  );

  return (
    <div className={cn("border-t bg-background", className)}>
      <ClientFooter
        footerLinks={footerLinks || defaultFooterLinks}
        copyright={copyright || defaultCopyright}
      />
    </div>
  );
}