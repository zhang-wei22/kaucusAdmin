import { FC } from "react";
import { Icon } from "./Icon";

export const FavoriteIcon: FC<{
  size?: any;
  color?: string;
  className?: string;
  onClick?: () => void;
}> = (props) => (
  <Icon alt="Arrow Down Icon" {...props}>
    <path
      xmlns="http://www.w3.org/2000/svg"
      d="M18.3333 7.70008L12.3416 7.18341L9.99996 1.66675L7.65829 7.19175L1.66663 7.70008L6.21663 11.6417L4.84996 17.5001L9.99996 14.3917L15.15 17.5001L13.7916 11.6417L18.3333 7.70008ZM9.99996 12.8334L6.86663 14.7251L7.69996 11.1584L4.93329 8.75841L8.58329 8.44175L9.99996 5.08341L11.425 8.45008L15.075 8.76675L12.3083 11.1667L13.1416 14.7334L9.99996 12.8334Z"
      fill="currentColor"
    />
  </Icon>
);
