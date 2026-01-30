import { FC } from "react";
import { Icon } from "./Icon";

export const CircleCheckedFilledIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Circle Checked Filled  Icon" {...props}>
    <rect width="20" height="20" rx="10" fill="currentColor" />
    <path
      d="M6.25 10L8.75 12.5L13.75 7.5"
      stroke="white"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="none"
    />
  </Icon>
);
