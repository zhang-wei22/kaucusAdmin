import { cn } from "@/shared/lib/utils";
import { FC, ReactNode } from "react";
import { Box } from "../Layout";

interface BorderBoxProps {
  children: ReactNode;
  variant?: "solid" | "gradient";
  color?: string;
  from?: string;
  to?: string;
  borderWidth?: number;
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  className?: string;
}

const radiusMap = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
} as const;

export const BorderBox: FC<BorderBoxProps> = ({
  children,
  variant = "solid",
  color = "#5EFCE8",
  from = "#5EFCE8",
  to = "#736EFE",
  borderWidth = 1,
  radius = "lg",
  className,
}) => {
  const radiusCls = radiusMap[radius];

  if (variant === "gradient") {
    return (
      <Box
        className={cn(`${radiusCls}`, className)}
        style={{
          padding: borderWidth,
          backgroundImage: `linear-gradient(to bottom, ${from}, ${to})`,
          borderRadius: radius,
        }}
      >
        <Box className={cn(radiusCls, "bg-white w-full h-full")}>
          {children}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      className={cn(radiusCls, `border ${color}`, className)}
      style={{ borderWidth }}
    >
      {children}
    </Box>
  );
};
