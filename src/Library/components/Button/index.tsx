import { cn } from "@/shared/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps, forwardRef, ReactNode } from "react";

const buttonStyles = cva(
  [
    "w-full",
    "block",
    "rounded-md",
    "font-semibold",
    "focus:outline-none",
    "disabled:cursor-not-allowed",
    "inline-flex items-center justify-center gap-2", // 👈 spacing for icons
  ],
  {
    variants: {
      variant: {
        solid: "",
        outline: "border-2",
        ghost: "transition-colors duration-300",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
      },
      colorscheme: {
        primary: "text-white",
      },
      textColor: {
        white: "text-white",
        black: "text-black",
        gray: "text-gray-600",
        red: "text-red-600",
      },
    },
    compoundVariants: [
      {
        variant: "solid",
        colorscheme: "primary",
        className: "bg-primary-600 hover:bg-primary-500",
      },
      {
        variant: "outline",
        colorscheme: "primary",
        className:
          "text-primary-600 border-primary-500 bg-transparent hover:bg-primary-100",
      },
      {
        variant: "ghost",
        colorscheme: "primary",
        className: "text-primary-600 bg-transparent hover:bg-primary-100",
      },
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
      colorscheme: "primary",
      textColor: "white",
    },
  }
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonStyles> & {
    prefixIcon?: ReactNode;
    suffixIcon?: ReactNode;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant,
      size,
      colorscheme,
      textColor,
      className,
      prefixIcon,
      suffixIcon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          buttonStyles({ variant, size, colorscheme, textColor, className })
        )}
        {...props}
      >
        {prefixIcon && <span className="flex-shrink-0">{prefixIcon}</span>}
        <span>{children}</span>
        {suffixIcon && <span className="flex-shrink-0">{suffixIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
