"use client";

import ClientHeader from "@blueprint/frontend/web/header/header";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface WebHeaderProps {
  logo?: string;
  iconLogo?: string;
  menus?: Array<{
    name: string;
    href?: string;
    columns?: {
      title: string;
      main: { name: string; href: string }[];
      bottom?: { name: string; href: string }[];
      variant?: "feature" | "default";
    }[];
    content?: React.ReactNode;
  }>;
  showAuthButtons?: boolean;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
}

export default function WebHeader({ 
  logo = "/assets/images/logo.svg",
  iconLogo = "/assets/images/logo-sm.svg", 
  menus,
  showAuthButtons = true,
  ctaText = "Get Started",
  ctaHref = "/auth/signup",
  className 
}: WebHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Default menus
  const defaultMenus = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Products",
      columns: [
        {
          title: "Explore Products",
          variant: "feature" as const,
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

  const menuItems = menus || defaultMenus;
  

  // Enhanced menus with auth buttons for web
  const enhancedMenus = showAuthButtons ? [
    ...menuItems,
    {
      name: "Auth",
      content: (
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost"
            size="sm"
            className="text-sm"
          >
            Sign In
          </Button>
          <Button 
            variant="default"
            size="sm"
            showArrow
            onClick={() => window.location.href = ctaHref}
          >
            {ctaText}
          </Button>
        </div>
      )
    }
  ] : menuItems;

  return (
    <div className={cn(
      "sticky top-0 z-50 transition-all duration-300",
      isScrolled ? "shadow-lg backdrop-blur-md bg-background/95 border-b" : "bg-background",
      className
    )}>
      <style jsx global>{`
        .wrap img {
          max-height: 40px !important;
          width: auto !important;
        }
      `}</style>
      <ClientHeader 
        logo={isScrolled ? iconLogo : logo}
        menus={enhancedMenus}
      />
    </div>
  );
}