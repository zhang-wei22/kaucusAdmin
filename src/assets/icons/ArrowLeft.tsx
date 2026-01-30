import { type FC } from "react";
import { Icon } from "./Icon";

export const ArrowLeftIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      xmlns="http://www.w3.org/2000/svg"
      d="M15.8332 9.99984H4.1665M4.1665 9.99984L9.99984 15.8332M4.1665 9.99984L9.99984 4.1665"
      stroke="currentColor"
      strokeWidth="1.66667"
      strokeLinejoin="round"
      fill="none"
    />
  </Icon>
);
