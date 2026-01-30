import { ArrowDownIcon } from "@/app/assets/icons/ArrowDown";
import { cn } from "@/shared/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps, forwardRef } from "react";
import { Box } from "../Layout";

const selectStyles = cva([
  "w-full",
  "h-11",
  "border",
  "border-grey-300",
  "px-2",
  "rounded-lg",
  "transition-all",
  "duration-100",
  "outline-none",
  "focus:outline-none",
  "focus:border-grey-300",
  "text-grey-700",
  "text-sm",
  "bg-white",
  "appearance-none",
]);

type SelectProps = ComponentProps<"select"> &
  VariantProps<typeof selectStyles> & {
    iconStyle?: string;
  };

export const InputSelect = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, iconStyle, children, ...props }, ref) => {
    return (
      <Box className="relative w-full">
        <select ref={ref} className={cn(selectStyles(), className)} {...props}>
          {children}
        </select>

        <Box
          className={cn(
            "pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 h-5 w-5"
          )}
        >
          <ArrowDownIcon className={iconStyle} />
        </Box>
      </Box>
    );
  }
);

InputSelect.displayName = "InputSelect";
