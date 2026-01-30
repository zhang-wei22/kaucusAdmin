import { ArrowLeftIcon } from "@/app/assets/icons/ArrowLeft";
import { KeyIcon } from "@/app/assets/icons/Key";
import { MailIcon } from "@/app/assets/icons/Mail";
import { Box, Button, Input, Text } from "@/Library/components";
import { BackgroundSection } from "@/Library/components/BackgroundSection";
import { BorderBox } from "@/Library/components/BorderBox";
import { Row } from "@/Library/components/Row";
import { ROUTES } from "@/shared/config";
import { Clickable } from "@/shared/lib/clickable/Clickable";
import { Go } from "@/shared/lib/navigator/Go";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const SendPasswordResetLinkForm = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // loginUser(email, password);
  };
  
  const { t } = useTranslation("auth");
  return (
    <Box className=" md:w-[768px] mx-auto ">
      <BackgroundSection
        className="min-h-screen flex p-4 items-center justify-center md:w-[768px] md:h-screen overflow-hidden"
        bgImage="/images/background-pattern-decorative.svg"
      >
        {sent && (
          <>
            <Box className="text-center">
              <Box className="flex items-center justify-center mb-4">
                <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
                  <MailIcon
                    color="text-grey-700"
                    className="ml-[1px] mt-[1px]"
                  />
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

              <Button
                onClick={() => {
                  setSent(!sent);
                }}
                className="shadow-button-box-shadow font-medium mb-4"
                size="md"
                variant="solid"
                type="submit"
              >
                {t("login.open_email_app")}
              </Button>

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
            </Box>
          </>
        )}
        {!sent && (
          <>
            <Box className="text-center">
              <Box className="flex items-center justify-center mb-4">
                <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
                  <KeyIcon
                    color="text-grey-700"
                    className="ml-[1px] mt-[1px]"
                  />
                </BorderBox>
              </Box>
              <Text className="text-center text-3xl mb-4" as="h1">
                {t("login.forgot_password")}?
              </Text>
              <Text className="text-center text-base mb-4" as="p">
                {t("login.no_worries_instructions")}
              </Text>
              <Box className="input-group mb-4">
                <label
                  htmlFor="email"
                  className="text-sm text-left text-grey-700 -mr-[-340px]"
                >
                  {t("login.email")}
                </label>
                <Box className="input-icon ">
                  <Input
                    // disabled={isLoading}
                    type="email"
                    id="email"
                    placeholder={t("login.email_placeholder")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Box>
              </Box>
              <Button
                onClick={() => {
                  setSent(!sent);
                }}
                className="shadow-button-box-shadow font-medium mb-4"
                size="md"
                variant="solid"
                type="submit"
              >
                {t("login.reset_password")}
              </Button>

              <Go to={`/${ROUTES.LOGIN}`}>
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
          </>
        )}
      </BackgroundSection>
    </Box>
  );
};
