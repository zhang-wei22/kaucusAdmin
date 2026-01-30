import { cn } from "@/shared/lib/utils";
import React from "react";

interface PulseCircleLoaderProps {
  size?: number | string;
  color?: string;
  className?: string;
  onClick?: () => void;
}

export const PulseCircleLoader: React.FC<PulseCircleLoaderProps> = ({
  size = 60,
  color = "currentColor",
  className = "",
}) => (
  <svg
    role="status"
    aria-label="Loading"
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={cn(color, className)}
  >
    <g fill="none" stroke="currentColor" strokeWidth="6">
      <circle cx="50" cy="50" r="30" strokeOpacity="0.12" />
      <circle
        cx="50"
        cy="50"
        r="30"
        strokeLinejoin="round"
        strokeDasharray="47.1 188.4"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 50 50"
          to="360 50 50"
          dur="1.4s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke-dasharray"
          values="47.1 188.4;141.3 94.2;47.1 188.4"
          dur="1.4s"
          repeatCount="indefinite"
        />
      </circle>
    </g>
  </svg>
);
