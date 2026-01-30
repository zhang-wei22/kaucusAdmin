import { FC } from "react";
import { Icon } from "./Icon";

export const ArrowUpRightIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      xmlns="http://www.w3.org/2000/svg"
      d="M3.5 8.5L8.5 3.5M8.5 3.5H3.5M8.5 3.5V8.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </Icon>
);
