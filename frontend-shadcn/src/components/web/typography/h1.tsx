// Import the H1 component from blueprint using the configured alias
import BlueprintH1 from "@blueprint/frontend/web/typography/h1";
import { cn } from "@/lib/utils";

interface H1Props extends React.HTMLAttributes<HTMLHeadingElement> {
  variant?: "default" | "hero" | "section";
  germanText?: boolean;
  medical?: boolean;
  children: React.ReactNode;
}

export default function h1({ 
  variant = "default", 
  className,
  germanText = false,
  medical = false,
  children,
  ...props 
}: H1Props) {
  const variants = {
    default: "text-3xl font-semibold leading-snug", // 32px, used once per page
    hero: "text-4xl md:text-5xl font-bold leading-snug",
    section: "text-3xl font-semibold mb-4 leading-snug"
  };

  return (
    <BlueprintH1 
      className={cn(variants[variant], className)}
      germanText={germanText}
      medical={medical}
      {...props} 
    >
      {children}
    </BlueprintH1>
  );
}