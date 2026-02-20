import BlueprintH4 from "@blueprint/frontend/web/typography/h4";
import { cn } from "@/lib/utils";

interface H4Props extends React.ComponentProps<typeof BlueprintH4> {
  variant?: "default" | "card" | "feature" | "testimonial";
}

export default function h4({ 
  variant = "default", 
  className, 
  ...props 
}: H4Props) {
  const variants = {
    default: "text-lg font-medium leading-relaxed leading-none", // 22px equivalent
    card: "text-lg font-semibold mb-3 text-foreground leading-none",
    feature: "text-lg font-medium mb-2 text-primary leading-none",
    testimonial: "text-lg font-medium text-foreground mb-2 leading-none"
  };

  return (
    <BlueprintH4 
      className={cn(variants[variant], className)} 
      {...props} 
    />
  );
}