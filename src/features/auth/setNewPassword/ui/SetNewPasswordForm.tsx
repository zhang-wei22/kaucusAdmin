import { CircleCheckedFilledIcon } from "@/app/assets/icons/CircleCheckedFilled";
import { PadLockIcon } from "@/app/assets/icons/PadLock";
import { Box, Button, Text } from "@/Library/components";
import { BackgroundSection } from "@/Library/components/BackgroundSection";
import { BorderBox } from "@/Library/components/BorderBox";
import { PasswordInput } from "@/Library/components/PasswordInput";
import { Row } from "@/Library/components/Row";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SuccessFragment } from "./components/SuccessFragment";

export const SetNewPasswordForm = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };
  const { t } = useTranslation("auth");
  return (
    <Box className="md:w-[33%] mx-auto ">
      <BackgroundSection
        className="min-h-screen  md:h-screen"
        bgImage="/images/background-pattern-decorative.svg"
      >
        {sent && <SuccessFragment />}
        {!sent && (
          <>
            <Box className="md:pt-[15%] p-4 pt-[50%]">
              <Box className="text-center items-center ">
                <Box className=" mb-4 flex items-center justify-center">
                  <BorderBox color="border-grey-200" className="h-12 w-12 p-2">
                    <PadLockIcon
                      color="text-grey-700"
                      className="ml-[1px] mt-[1px]"
                    />
                  </BorderBox>
                </Box>
                <Text className="text-3xl text-center mb-4" as="h1">
                  {t("login.set_new_password")}
                </Text>
                <Text className="text-base text-center mb-4" as="p">
                  {t("login.set_new_password_msg")}
                </Text>
              </Box>
              <Box className="input-group mb-4">
                <label
                  htmlFor="password"
                  className="text-sm text-left text-grey-700 "
                >
                  {t("login.password")}
                </label>
                <Box className="input-icon ">
                  <PasswordInput
                    // disabled={isLoading}
                    id="password"
                    placeholder={t("login.new_password_placeholder")}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Box>
              </Box>
              <Box className="input-group mb-4">
                <label
                  htmlFor="confirm_password"
                  className="text-sm text-left text-grey-700 "
                >
                  {t("login.confirm_password")}
                </label>
                <Box className="input-icon ">
                  <PasswordInput
                    // disabled={isLoading}
                    id="confirm_password"
                    placeholder={t("login.confirm_new_password_placeholder")}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </Box>
              </Box>

              <Box className="mb-2">
                <Row>
                  <Box className="w-5 h-5">
                    <CircleCheckedFilledIcon color="text-grey-300" />
                  </Box>
                  <Box>
                    <Text className="text-sm text-grey-600">
                      {t("login.password_match_8_chars")}
                    </Text>
                  </Box>
                </Row>
              </Box>

              <Box className="mb-4">
                <Row>
                  <Box className="w-5 h-5">
                    <CircleCheckedFilledIcon color="text-grey-300" />
                  </Box>
                  <Box>
                    <Text className="text-sm text-grey-600">
                      {t("login.must_contain_special_char")}
                    </Text>
                  </Box>
                </Row>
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
            </Box>
          </>
        )}
      </BackgroundSection>
    </Box>
  );
};
