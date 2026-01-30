import { FC } from "react";
import { BorderBox } from "../BorderBox";
import { Box } from "../Layout";
import { Row } from "../Row";
import { Text } from "../Text";

interface ErrorOrSuccessProps {
  variant?: "warning" | "success";
  title?: string;
  message?: string;
}

export const ErrorOrSuccess: FC<ErrorOrSuccessProps> = ({
  variant = "warning",
  title = "Error",
  message = "This username has been picked already",
}) => {
  const bgClass = variant === "success" ? "bg-success-50" : "bg-warning-50";
  const textClass =
    variant === "success" ? "text-success-700" : "text-warning-700";
  const borderClass =
    variant === "success" ? "border-success-200" : "border-warning-200";

  return (
    <BorderBox radius="full" color={borderClass}>
      <Box className={`${bgClass} rounded-full p-2 ${textClass}`}>
        <Row className="items-center gap-2">
          <BorderBox
            radius="full"
            color={borderClass}
            className="py-1 px-4 bg-white text-sm font-medium"
          >
            {title}
          </BorderBox>
          <Box>
            <Text as="p">{message}</Text>
          </Box>
        </Row>
      </Box>
    </BorderBox>
  );
};
