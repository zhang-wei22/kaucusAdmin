import { cn } from "@/shared/lib/utils";
import { type FC, type ImgHTMLAttributes } from "react";

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  rounded?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";

  shadow?: boolean;
  bordered?: boolean;

  align?: "left" | "center" | "right" | "none";
}

export const Image: FC<ImageProps> = ({
  src,
  alt,
  rounded = "none",
  shadow = false,
  bordered = false,
  align = "none",
  className,
  ...props
}) => {
  const roundedMap: Record<NonNullable<ImageProps["rounded"]>, string> = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    full: "rounded-full",
  };

  const alignMap: Record<NonNullable<ImageProps["align"]>, string> = {
    left: "mx-0 mr-auto",
    center: "mx-auto",
    right: "mx-0 ml-auto",
    none: "",
  };

  return (
    <img
      src={src}
      alt={alt}
      className={cn(
        "object-cover",
        roundedMap[rounded],
        alignMap[align],
        shadow && "shadow-md",
        bordered && "border border-customGray",
        className
      )}
      {...props}
    />
  );
};
