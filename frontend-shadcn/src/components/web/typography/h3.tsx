import BlueprintH3 from "@blueprint/frontend/web/typography/h3";
import { cn } from "@/lib/utils";

interface H3Props extends React.ComponentProps<typeof BlueprintH3> {
  variant?: "default" | "subtitle" | "neutral" | "description" | "card";
}

export default function h3({ 
  variant = "default", 
  className, 
  ...props 
}: H3Props) {
  const variants = {
    default: "text-xl font-medium leading-[1.25]",
    subtitle: "text-xl font-medium text-muted-foreground leading-[1.25]", // Neutral subtext under H1
    neutral: "text-xl font-normal text-muted-foreground leading-[1.25]",
    description: "text-xl text-muted-foreground leading-[1.25] max-w-3xl", // For hero descriptions
    card: "text-lg font-medium mb-3 text-foreground leading-[1.25]"
  };

  return (
    <BlueprintH3 
      className={cn(variants[variant], className)} 
      {...props} 
    />
  );
}