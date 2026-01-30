import { cn } from "@/shared/lib/utils";
import { FC, ReactNode } from "react";
import { Box } from "../Layout";

interface RowProps {
  children: ReactNode;
  align?: "start" | "center" | "end" | "between" | "around" | "evenly";
  crossAlign?: "start" | "center" | "end" | "stretch";
  gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10; // only valid Tailwind gaps
  className?: string;
}

export const Row: FC<RowProps> = ({
  children,
  align = "start",
  crossAlign = "center",
  gap = 2,
  className,
}) => {
  const alignMap: Record<NonNullable<RowProps["align"]>, string> = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around",
    evenly: "justify-evenly",
  };

  const crossAlignMap: Record<NonNullable<RowProps["crossAlign"]>, string> = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  };

  const gapMap: Record<NonNullable<RowProps["gap"]>, string> = {
    0: "gap-0",
    1: "gap-1",
    2: "gap-2",
    3: "gap-3",
    4: "gap-4",
    5: "gap-5",
    6: "gap-6",
    8: "gap-8",
    10: "gap-10",
  };

  return (
    <Box
      className={cn(
        "flex",
        alignMap[align],
        crossAlignMap[crossAlign],
        gapMap[gap],
        className
      )}
    >
      {children}
    </Box>
  );
};
