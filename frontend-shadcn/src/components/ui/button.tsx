import { Button as BlueprintButton, buttonVariants } from "@blueprint/frontend/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, ArrowRight } from "lucide-react";
import React from "react";

interface ButtonProps extends Omit<React.ComponentProps<typeof BlueprintButton>, 'variant' | 'size'> {
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: "default" | "destructive" | "outline" | "secondary" | "tertiary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  showArrow?: boolean;
  asChild?: boolean;
}

function Button({ 
  children, 
  className, 
  isLoading = false,
  leftIcon,
  rightIcon,
  variant = "default",
  size = "default",
  showArrow = false,
  disabled,
  asChild = false,
  ...props 
}: ButtonProps) {

  if (asChild) {
    return (
      <BlueprintButton
        asChild
        variant={variant}
        size={size}
        className={className}
        {...props}
      >
        {children}
      </BlueprintButton>
    );
  }
  
  return (
    <BlueprintButton
      variant={variant}
      size={size}
      className={className}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
      {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!isLoading && showArrow && (
        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
      )}
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </BlueprintButton>
  );
}

export { Button, buttonVariants };
export type { ButtonProps };