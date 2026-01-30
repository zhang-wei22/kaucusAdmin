import { MouseEvent, ReactNode } from "react";

type ClickableProps = {
  onClick?: (e: MouseEvent<HTMLDivElement>) => void;
  children: ReactNode;
  className?: string;
};

export const Clickable = ({ onClick, children, className }: ClickableProps) => {
  return (
    <div
      onClick={(e) => onClick?.(e)}
      className={`cursor-pointer hover:opacity-80 active:scale-95 transition ${className}`}
    >
      {children}
    </div>
  );
};
