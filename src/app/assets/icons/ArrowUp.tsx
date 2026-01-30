import { FC } from "react";
import { Icon } from "./Icon";

export const ArrowUpIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      d="M5.99992 10.6666V1.33325M5.99992 1.33325L1.33325 5.99992M5.99992 1.33325L10.6666 5.99992"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </Icon>
);
