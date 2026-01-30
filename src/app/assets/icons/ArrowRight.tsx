import { FC } from "react";
import { Icon } from "./Icon";

export const ArrowRightIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      d="M10.8223 4.44751L15.3748 9.00001L10.8223 13.5525"
      stroke="currentColor"
      strokeWidth="1.5"
      stroke-miterlimit="10"
      strokeLinejoin="round"
      fill="none"
    />
    <path
      d="M2.625 9H15.2475"
      stroke="currentColor"
      strokeWidth="1.5"
      stroke-miterlimit="10"
      strokeLinejoin="round"
      fill="none"
    />
  </Icon>
);
