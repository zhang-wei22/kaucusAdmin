import { ComponentPropsWithRef, forwardRef } from "react";

export type HeaderProps = ComponentPropsWithRef<"header">;

export const Header = forwardRef<HTMLDivElement, HeaderProps>(
  ({ ...props }, ref) => {
    return <header ref={ref} {...props} />;
  }
);
