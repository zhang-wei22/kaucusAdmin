import { FC } from "react";
import { Icon } from "./Icon";

export const CircleCheckedIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      xmlns="http://www.w3.org/2000/svg"
      d="M8.74967 14.0002L12.2497 17.5002L19.2497 10.5002M25.6663 14.0002C25.6663 20.4435 20.443 25.6668 13.9997 25.6668C7.55635 25.6668 2.33301 20.4435 2.33301 14.0002C2.33301 7.55684 7.55635 2.3335 13.9997 2.3335C20.443 2.3335 25.6663 7.55684 25.6663 14.0002Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="none"
    />
  </Icon>
);
