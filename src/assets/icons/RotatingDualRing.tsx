import { cn } from "@/shared/lib/utils";

interface DualRingLoaderProps {
  size?: number | string;
  color?: string;
  className?: string;
}

export const DualRingLoader: React.FC<DualRingLoaderProps> = ({
  size = 48,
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
    <g transform="translate(50,50)">
      <circle
        r="36"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        opacity="0.25"
      />
      <path
        d="M36 0 A36 36 0 0 1 0 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinejoin="round"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0"
          to="360"
          dur="1s"
          repeatCount="indefinite"
        />
      </path>
    </g>
  </svg>
);
