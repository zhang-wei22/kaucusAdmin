import { cn } from "@/shared/lib/utils";

interface LoadingSpinnerProps {
  size?: number | string;
  color?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 48,
  color = "currentColor",
  className = "",
}) => (
  <svg
    role="status"
    aria-label="Loading"
    width={size}
    height={size}
    viewBox="0 0 50 50"
    className={cn(color, className)}
  >
    <circle
      cx="25"
      cy="25"
      r="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeDasharray="31.4 31.4"
      transform="rotate(-90 25 25)"
    >
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="0 25 25"
        to="360 25 25"
        dur="0.9s"
        repeatCount="indefinite"
      />
    </circle>
  </svg>
);
