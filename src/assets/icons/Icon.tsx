import { cn } from "@/shared/lib/utils";
import { FC, ReactNode } from "react";

interface IconProps {
  children: ReactNode;
  alt?: string;
  size?: "sm" | "md" | "lg" | number;
  color?: string;
  stroke?: string;
  className?: string;
  onClick?: () => void;
}

export const Icon: FC<IconProps> = ({
  children,
  alt = "icon",
  size = "md",
  color = "text-grey-800",

  className,
  onClick,
}) => {
  const sizeClasses =
    typeof size === "number"
      ? `w-[${size}px] h-[${size}px]`
      : {
          sm: "w-4 h-4",
          md: "w-8 h-8",
          lg: "w-12 h-12",
        }[size];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={alt}
      className={cn(sizeClasses, color, onClick && "cursor-pointer", className)}
      onClick={onClick}
    >
      {children}
    </svg>
  );
};
