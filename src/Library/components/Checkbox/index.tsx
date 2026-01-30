import { cn } from "@/shared/lib/utils";
import { Input } from "../Input";
import { Text } from "../Text";

type CheckboxProps = {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  disabled?: boolean;
  inputClass?: string;
  labelClass?: string;
};

export const Checkbox = ({
  label,
  checked = false,
  onChange,
  className,
  disabled = false,
  inputClass = "h-4 w-4 rounded-lg border-gray-300 text-blue-600 focus:ring-blue-500",
  labelClass = "text-sm text-gray-700",
}: CheckboxProps) => {
  return (
    <label
      className={cn(
        "flex items-center space-x-2 cursor-pointer select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <Input
        type="checkbox"
        className={inputClass}
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
      />
      {label && (
        <Text as="span" className={labelClass}>
          &nbsp;
          {label}
        </Text>
      )}
    </label>
  );
};
