import { Link } from "react-router-dom";
import { cn } from "../utils";

type GoProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
};

export const Go = ({ to, className, children }: GoProps) => {
  return (
    <Link
      to={to}
      className={cn(
        `block cursor-pointer hover:opacity-80 transition`,
        className
      )}
    >
      {children}
    </Link>
  );
};
