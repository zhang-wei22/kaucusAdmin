import { Box } from "../Layout";

type BackgroundSectionProps = {
  bgColor?: string;
  bgImage?: string;
  fullHeight?: boolean;
  contain?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export const BackgroundSection = ({
  bgColor = "bg-gray-200",
  bgImage,
  fullHeight = false,
  contain = false,
  children,
  className,
}: BackgroundSectionProps) => {
  return (
    <Box
      className={`w-full ${fullHeight ? "h-screen" : "h-auto"} ${
        bgImage ? "" : bgColor
      } ${
        contain ? "bg-contain" : "bg-cover"
      } bg-center bg-no-repeat ${className}`}
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      {children}
    </Box>
  );
};
