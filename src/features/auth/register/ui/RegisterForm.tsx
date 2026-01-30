import { GoogleLogo } from "@/app/assets/icons/GoogleLogo";
import { Box, Button, Input, Text } from "@/Library/components";
import { Checkbox } from "@/Library/components/Checkbox";
import { Image } from "@/Library/components/Image";
import { InputSelect } from "@/Library/components/InputSelect";
import { PasswordInput } from "@/Library/components/PasswordInput";
import { Row } from "@/Library/components/Row";
import { ROUTES } from "@/shared/config";
import { Go } from "@/shared/lib/navigator/Go";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useRegister } from "../model";
const RegisterForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [next, setNext] = useState(false);
  const [isLoading] = useState(false);
  const { registerUser } = useRegister();
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser(email, password);
  };
  const { t } = useTranslation("auth");

  return (
    <Box className="relative h-[95%]">
      <Box className="m-5 hidden md:block">
        <Image src="/images/kaucus-logo-with-text.svg" />
      </Box>
      <Box className="w-full md:w-[360px] p-4 mx-auto justify-center">
        <form onSubmit={onSubmit}>
          <Text as="h2" className="text-4xl font-bold text-grey-900 mt-5">
            Sign Up
          </Text>
          <Text as="p" className="text-base font-normal text-grey-600 mb-5 ">
            Africa’s Derivatives Trading Platform
          </Text>
          {next && (
            <>
              <Box className="input-group mb-4">
                <label htmlFor="username" className="text-sm text-grey-700">
                  Username
                </label>
                <Box className="input-icon ">
                  <Input
                    className="bg-white"
                    disabled={isLoading}
                    type="text"
                    id="username"
                    placeholder={"Enter your username"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Box>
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
                    placeholder={"Create a password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Box>
                <label
                  htmlFor="password"
                  className="text-sm text-left text-grey-500 "
                >
                  Must be at least 8 characters
                </label>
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
                    placeholder={t("login.re_enter_your_password")}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </Box>
              </Box>

              <Button
                className="shadow-button-box-shadow font-medium mb-4"
                size="md"
                variant="solid"
                onClick={() => setNext(!next)}
              >
                {t("login.signUp")}
              </Button>
            </>
          )}
          {!next && (
            <>
              <Box className="input-group mb-4">
                <label htmlFor="email" className="text-sm text-grey-700">
                  {t("login.email")}
                </label>
                <Box className="input-icon ">
                  <Input
                    disabled={isLoading}
                    type="email"
                    id="email"
                    placeholder={"Enter your email"}
                    value={email}
                    className=""
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Box>
              </Box>

              <Box className="input-group mb-4">
                <label htmlFor="country" className="text-sm text-grey-700">
                  Country of residence
                </label>

                <InputSelect defaultValue={"Select a country"} id="country">
                  <option disabled defaultValue="">
                    {"Select a country"}
                  </option>
                  <option value="fr">France</option>
                  <option value="ng">Nigeria</option>
                  <option value="us">United States</option>
                </InputSelect>
              </Box>

              <Box className="input-group mb-4">
                <Row>
                  <Checkbox />
                  <Box className="text-sm">
                    <Text as="span" className="text-sm">
                      I agree to the
                    </Text>{" "}
                    <Go to={ROUTES.TERMS_OF_SERVICE} className="inline">
                      <Text as="span" className="text-blue-500 text-sm">
                        Terms Of Service
                      </Text>
                    </Go>{" "}
                    <Text as="span" className="text-sm">
                      to the
                    </Text>{" "}
                    <Go to={ROUTES.PRIVACY_POLICY} className="inline">
                      <Text as="span" className="text-blue-500 text-sm">
                        Privacy Policy
                      </Text>
                    </Go>{" "}
                    <Text as="span" className="'text-sm">
                      and to the
                    </Text>{" "}
                    <Go to={ROUTES.TRADING_FEE} className="inline">
                      <Text as="span" className="text-blue-500 text-sm">
                        Fees.
                      </Text>
                    </Go>
                  </Box>
                </Row>
              </Box>
              <Button
                className="shadow-button-box-shadow font-medium mb-4"
                size="md"
                variant="solid"
                onClick={() => setNext(!next)}
              >
                Proceed
              </Button>
            </>
          )}

          <Box className="mb-4">
            <Row align="center">
              <Box>
                <Row>
                  <Box>
                    <Text as="span" className="text-sm text-grey-600">
                      Already have an account?
                    </Text>
                  </Box>
                  <Box>
                    <Go to={`/${ROUTES.LOGIN}`}>
                      <Text as="p" className="text-sm text-blue-700">
                        Log in
                      </Text>
                    </Go>
                  </Box>
                </Row>
              </Box>
            </Row>
          </Box>
        </form>
      </Box>
      <Box className="absolute bottom-0 w-full ml-5">
        <Text className="text-grey-600 text-sm">&copy; Kaucus 2077</Text>
      </Box>
    </Box>
  );
};

export default RegisterForm;
