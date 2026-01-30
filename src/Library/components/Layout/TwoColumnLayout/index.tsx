import { ReactNode } from "react";
import { Box } from "../Box";

type TwoColumnLayoutProps = {
  showBackground?: boolean;
  right?: ReactNode;
  left?: ReactNode;
};

export const TwoColumnLayout = ({
  showBackground = true,
  right,
  left,
}: TwoColumnLayoutProps) => {
  return (
    <Box className="grid grid-cols-1 md:grid-cols-2 w-full h-screen">
      <Box className={showBackground ? "bg-green-500" : ""}>{left}</Box>
      <Box
        className={
          showBackground ? "hidden md:block bg-yellow-500" : "hidden md:block"
        }
      >
        {right}
      </Box>
    </Box>
  );
};
