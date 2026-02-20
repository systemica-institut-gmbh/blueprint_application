import BlueprintH2 from "@blueprint/frontend/web/typography/h2";
import { cn } from "@/lib/utils";

interface H2Props extends React.ComponentProps<typeof BlueprintH2> {
  variant?: "default" | "section" | "card" | "feature";
}

export default function h2({ 
  variant = "default", 
  className, 
  ...props 
}: H2Props) {
  const variants = {
    default: "text-2xl font-semibold tracking-tight leading-tight", // 28px, bigger and formal
    section: "text-2xl font-semibold mb-8 text-center leading-tight",
    card: "text-2xl font-semibold mb-4 leading-tight",
    feature: "text-2xl md:text-3xl font-semibold mb-6 leading-tight"
  };

  return (
    <BlueprintH2 
      className={cn(variants[variant], "text-foreground", className)} 
      {...props} 
    />
  );
}