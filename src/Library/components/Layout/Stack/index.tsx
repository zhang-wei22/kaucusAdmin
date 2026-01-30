import { Box, BoxProps } from "@/Library/components";
import { cn } from "@/shared/lib/utils";

type StackProps = BoxProps;

export const Stack = ({ className, ...props }: StackProps) => {
  return (
    <Box className={cn("flex flex-col items-start", className)} {...props} />
  );
};
