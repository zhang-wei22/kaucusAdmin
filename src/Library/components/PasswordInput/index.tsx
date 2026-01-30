import { EyeOpenIcon } from "@/app/assets/icons/EyeOpen";
import { EyeSlashIcon } from "@/app/assets/icons/EyeSlash";
import { cn } from "@/shared/lib/utils";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps, forwardRef, useState } from "react";
import { Box } from "../Layout";

const inputStyles = cva([
  "h-auto",
  "border",
  "bg-transparent",
  "border-none",
  "p-2",
  "rounded-lg",
  "transition-all",
  "duration-100",
  "outline-none",
  "focus:outline-none",
  "focus:border-none",
  "placeholder:text-grey-500",
  "text-grey-700",
  "placeholder:text-sm",
  "text-sm",
  "flex-1",
]);

type InputProps = ComponentProps<"input"> & VariantProps<typeof inputStyles>;

export const PasswordInput = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <Box className=" flex   w-full border-grey-300 border rounded-lg h-11">
        <input
          ref={ref}
          type={showPassword ? "text" : "password"}
          autoComplete="off"
          className={cn(inputStyles({ className }))}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className=" right-3 top-1/2 -translate-y-1/2 text-grey-500 hover:text-grey-700"
        >
          {showPassword ? (
            <EyeOpenIcon className=" mt-[30px]" color="text-gray-500" />
          ) : (
            <EyeSlashIcon className=" mt-[30px] " color="text-gray-500" />
          )}
        </button>
      </Box>
    );
  }
);
