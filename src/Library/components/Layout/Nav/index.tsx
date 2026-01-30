import { ComponentPropsWithRef, forwardRef, ReactNode } from "react";

export type NavProps = ComponentPropsWithRef<"nav"> & {
  children?: ReactNode;
};

export const Nav = forwardRef<HTMLElement, NavProps>(
  ({ children, ...props }, ref) => {
    return (
      <nav ref={ref} {...props}>
        {children}
      </nav>
    );
  }
);

Nav.displayName = "Nav";
