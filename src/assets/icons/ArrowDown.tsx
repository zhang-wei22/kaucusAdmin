import { FC } from "react";
import { Icon } from "./Icon";

export const ArrowDownIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      d="M15.4401 6.7124L10.5501 11.6024C9.97256 12.1799 9.02756 12.1799 8.45006 11.6024L3.56006 6.7124"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinejoin="round"
      fill="none"
    />
  </Icon>
);
