import { ArrowLeftIcon } from "@/app/assets/icons/ArrowLeft";
import { CircleCheckedIcon } from "@/app/assets/icons/CircleChecked";
import { MailIcon } from "@/app/assets/icons/Mail";
import { Box, Button, Text } from "@/Library/components";
import { BackgroundSection } from "@/Library/components/BackgroundSection";
import { BorderBox } from "@/Library/components/BorderBox";
import { OtpInput } from "@/Library/components/OtpInput";
import { Row } from "@/Library/components/Row";
import { ROUTES } from "@/shared/config";
import { Clickable } from "@/shared/lib/clickable/Clickable";
import { Go } from "@/shared/lib/navigator/Go";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const VerifyForm = () => {
  const [manual, setManual] = useState(false);
  const [verified, setVerified] = useState(false);
  const { t } = useTranslation("auth");
  return (
    <Box className="md:w-[768px] mx-auto ">
      <BackgroundSection
        className="min-h-screen flex p-4 items-center justify-center md:w-[768px] md:h-screen overflow-hidden"
        bgImage="/images/background-pattern-decorative.svg"
      >
        {verified && (
          <Box className="text-center">
            <Box className="flex items-center justify-center mb-4">
              <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
                <CircleCheckedIcon
                  color="text-grey-700"
                  className="ml-[1px] mt-[1px]"
                />
              </BorderBox>
            </Box>
            <Text className="text-center text-3xl mb-4" as="h1">
              {t("login.email_verified")}
            </Text>
            <Text className="text-center text-base mb-4" as="p">
              {t("login.email_verified_msg")}
            </Text>
            <Go to={`/${ROUTES.DASHBOARD}`}>
              <Button
                className="shadow-button-box-shadow font-medium mb-5 min-w-[360px]"
                size="md"
                variant="solid"
              >
                {t("login.continue")}
              </Button>
            </Go>
          </Box>
        )}
        {!verified && (
          <Box className="text-center">
            <Box className="flex items-center justify-center mb-4">
              <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
                <MailIcon color="text-grey-700" className="ml-[1px] mt-[1px]" />
              </BorderBox>
            </Box>
            <Text className="text-center text-3xl mb-4" as="h1">
              {t("login.check_your_email")}
            </Text>

            <Text className="text-center text-base" as="p">
              {t("login.we_sent_a_verification_link_to")}
            </Text>
            <Text className="text-center text-base mb-5" as="p">
              princechidubem@yahoo.com
            </Text>
            {!manual && (
              <Button
                onClick={() => {
                  setManual(!manual);
                }}
                className="shadow-button-box-shadow font-medium mb-5 min-w-[360px]"
                size="md"
                variant="solid"
              >
                {t("login.enter_code_manually")}
              </Button>
            )}
            {manual && (
              <Box className="mb-5 flex items-center justify-center">
                <OtpInput
                  length={4}
                  onChange={(v) => {
                    console.log(v);
                  }}
                />
              </Box>
            )}
            {manual && (
              <Button
                onClick={() => {
                  setVerified(!verified);
                }}
                className="shadow-button-box-shadow font-medium mb-5 min-w-[360px]"
                size="md"
                variant="solid"
              >
                {t("login.verify_email")}
              </Button>
            )}
            {manual && (
              <Box className="mb-4">
                <Row align="center">
                  <Box>
                    <Row>
                      <Box>
                        <Text as="span" className="text-sm text-grey-600">
                          {t("login.didnt_receive_he_email")}
                        </Text>
                      </Box>
                      <Box>
                        <Clickable
                          onClick={(e) => {
                            console.log(e);
                            alert("👉");
                          }}
                        >
                          <Text as="p" className="text-sm text-blue-700">
                            {t("login.click_to_resend")}
                          </Text>
                        </Clickable>
                      </Box>
                    </Row>
                  </Box>
                </Row>
              </Box>
            )}
            <Go to={`/${ROUTES.CREATE_ACCOUNT}`}>
              <Button
                className=" text-grey-600 font-medium text-sm"
                prefixIcon={
                  <ArrowLeftIcon
                    className="w-6 h-6 mt-1"
                    color="text-grey-600"
                  />
                }
                size="md"
                variant="ghost"
              >
                {t("login.back_to_log_in")}
              </Button>
            </Go>
          </Box>
        )}
      </BackgroundSection>
    </Box>
  );
};
