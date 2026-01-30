interface BouncingDotsLoaderProps {
  size?: number | string;
  color?: string;
  className?: string;
}

export const BouncingDotsLoader: React.FC<BouncingDotsLoaderProps> = ({
  size = 60,
  color = "currentColor",
  className = "",
}) => (
  <svg
    role="status"
    aria-label="Loading"
    width={size}
    height={(Number(size) || 60) / 3}
    viewBox="0 0 80 20"
    className={className}
    style={{ color }}
  >
    <circle cx="10" cy="10" r="6" fill="currentColor">
      <animate
        attributeName="cy"
        values="10;4;10"
        dur="0.6s"
        repeatCount="indefinite"
        begin="0s"
      />
    </circle>
    <circle cx="40" cy="10" r="6" fill="currentColor">
      <animate
        attributeName="cy"
        values="10;4;10"
        dur="0.6s"
        repeatCount="indefinite"
        begin="0.15s"
      />
    </circle>
    <circle cx="70" cy="10" r="6" fill="currentColor">
      <animate
        attributeName="cy"
        values="10;4;10"
        dur="0.6s"
        repeatCount="indefinite"
        begin="0.3s"
      />
    </circle>
  </svg>
);
