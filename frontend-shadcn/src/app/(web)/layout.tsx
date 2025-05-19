"use client";

import CookieConsent from "@/components/web/header/cookie-consent";
import ClientHeader from "@/components/web/header/header";
import ClientFooter from "@components/web/footer/footer";
import Link from "next/link";

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const footerLinks = [
    [
      {
        name: "About",
        subLinks: [
          { name: "Our Story", href: "/" },
          // { name: "Careers", href: "/" },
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

  // Header menu items
  const menus = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Products",
      columns: [
        {
          title: "Explore Products",
          variant: "feature",
          main: [
            { name: "View All Products", href: "/products/all" },
            { name: "Product Category 1", href: "/products/category-1" },
            { name: "Product Category 2", href: "/products/category-2" },
            { name: "Product Category 3", href: "/products/category-3" },
            { name: "Featured Products", href: "/products/featured" },
            { name: "Special Editions", href: "/products/special" },
          ],
          bottom: [
            { name: "Compare Products", href: "/products/compare" },
            { name: "Why Choose Our Products", href: "/products/why" },
          ],
        },
        {
          title: "Shop Products",
          main: [
            { name: "Shop All", href: "/shop" },
            { name: "Product Customization", href: "/shop/customize" },
            { name: "Accessories", href: "/shop/accessories" },
            { name: "Product Add-ons", href: "/shop/add-ons" },
            { name: "Trade-In Program", href: "/trade-in" },
            { name: "Financing Options", href: "/financing" },
          ],
        },
        {
          title: "Product Support",
          main: [
            { name: "Product Help Center", href: "/support" },
            { name: "Premium Care", href: "/premium-care" },
            { name: "Software Updates", href: "/updates" },
            { name: "For Family Use", href: "/family" },
            { name: "Compatible Apps", href: "/apps" },
            { name: "Membership Benefits", href: "/membership" },
          ],
        },
      ],
    },
    {
      name: "Custom Submenu",
      content: (
        <div className="relative group">
          <div className="mb-4 outline-none text-base font-medium">
            Custom menu
          </div>
          <div className="w-48 bg-white group-hover:block font-normal text-sm">
            <ul className="flex flex-col gap-2">
              <li className="hover:text-primary">
                <a href="#item1" className="text-muted-foreground">
                  Submenu Item 1
                </a>
              </li>
              <li className="hover:text-primary">
                <a href="#item2" className="text-muted-foreground">
                  Submenu Item 2
                </a>
              </li>
              <li className="hover:text-primary">
                <a href="#item3" className="text-muted-foreground">
                  Submenu Item 3
                </a>
              </li>
              <li className="hover:text-primary">
                <a href="#item4" className="text-muted-foreground">
                  Submenu Item 4
                </a>
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <CookieConsent
        title="We value your privacy."
        description={
          <p className="text-sm md:text-base text-muted mb-4">
            For example, cookies allow us to remember whether you have been here
            before or to collect usage statistics.{" "}
            <Link href="/cookie-settings" className="underline">
              Cookie settings
            </Link>
          </p>
        }
      />
      <ClientHeader logo="/assets/images/logo.svg" menus={menus} />
      {children}
      <ClientFooter footerLinks={footerLinks} />
    </>
  );
}
