import { FC, useEffect, useState } from "react";
import { ErrorOrSuccess } from "../ErrorOrSuccess/ErrorOrSuccess";

interface ToastProps {
  variant?: "warning" | "success";
  title?: string;
  message?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  duration?: number;
  show?: boolean;
  onClose?: () => void;
}

export const Toast: FC<ToastProps> = ({
  variant = "warning",
  title,
  message,
  position = "top-right",
  duration = 3000,
  show = false,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(show);
  const [animation, setAnimation] = useState<"in" | "out" | null>(null);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      setAnimation("in");

      const fadeOutDelay = setTimeout(
        () => setAnimation("out"),
        duration - 300
      );
      const closeDelay = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => {
        clearTimeout(fadeOutDelay);
        clearTimeout(closeDelay);
      };
    } else if (isVisible) {
      setAnimation("out");
      const timeout = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [show, duration, onClose]);

  const positionClasses = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
  }[position];

  if (!isVisible) return null;

  return (
    <div
      className={`fixed z-50 ${positionClasses} ${
        animation === "in"
          ? "animate-fade-in"
          : animation === "out"
          ? "animate-fade-out"
          : ""
      }`}
    >
      <ErrorOrSuccess variant={variant} title={title} message={message} />
    </div>
  );
};
