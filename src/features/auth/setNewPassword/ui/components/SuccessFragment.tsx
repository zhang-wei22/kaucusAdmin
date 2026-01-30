import { CircleCheckedIcon } from "@/app/assets/icons/CircleChecked";
import { Box, Button, Text } from "@/Library/components";
import { BorderBox } from "@/Library/components/BorderBox";
import { useTranslation } from "react-i18next";
export const SuccessFragment = () => {
  const { t } = useTranslation("auth");

  return (
    <>
      <Box className="text-center md:pt-[50%] p-4 pt-[50%]">
        <Box className="flex items-center justify-center mb-4">
          <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
            <CircleCheckedIcon
              color="text-grey-700"
              className="ml-[1px] mt-[1px]"
            />
          </BorderBox>
        </Box>
        <Text className="text-center text-3xl mb-4" as="h1">
          {t("login.password_reset")}
        </Text>
        <Text className="text-center text-base mb-4" as="p">
          {t("login.password_reset_msg")}
        </Text>

        <Button
          onClick={() => {
            //setSent(!sent);
          }}
          className="shadow-button-box-shadow font-medium mb-4"
          size="md"
          variant="solid"
          type="submit"
        >
          {t("login.continue")}
        </Button>
      </Box>
    </>
  );
};
