import { BouncingDotsLoader } from "@/app/assets/icons/BouncingDots";
import { GoogleLogo } from "@/app/assets/icons/GoogleLogo";
import { Box, Button, Input, Text } from "@/Library/components";
import { BackgroundSection } from "@/Library/components/BackgroundSection";
import { Checkbox } from "@/Library/components/Checkbox";
import { Image } from "@/Library/components/Image";
import { PasswordInput } from "@/Library/components/PasswordInput";
import { Row } from "@/Library/components/Row";
import { Toast } from "@/Library/components/Toast";
import { ROUTES } from "@/shared/config";
import { Go } from "@/shared/lib/navigator/Go";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Navigate } from "react-router-dom";
import { useLogin } from "../model";
export const AuthForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [show, setShow] = useState(false);
  const { loginUser } = useLogin();
  const onSubmit = (e: React.FormEvent) => {
    setHasError(false);
    setShow(false);
    e.preventDefault();
    loginUser(email, password);
  };
  // useEffect(() => {
  //   if (error) {

  //     setHasError(true);
  //   }
  //   if (error || success) {
  //     setShow(true);
  //   }
  // }, [error, success]);

  // if (success) {
  //   return <Navigate to="/trade" replace />;
  // }
  return (
    <Box className="relative h-[95%]">
      <BackgroundSection
        className="h-20 block md:hidden overflow-hidden"
        bgImage="/images/top-login-image-mobile.png"
      />
      <Box className="m-5 hidden md:block">
        <Image src="/images/kaucus-logo-with-text.svg" />
      </Box>
      {/* 
      <Toast
        show={show}
        title={hasError ? "Error" : "Success"}
        message={hasError ? error : success}
        duration={3300}
        position="top-left"
        variant={hasError ? "warning" : "success"}
      /> */}

      <Box className="w-full md:w-[360px] p-4 mx-auto justify-center">
        <form onSubmit={onSubmit}>
          <Text as="h2" className="text-4xl font-bold text-grey-900 mb-5 mt-10">
            Log in
          </Text>
          <Text
            as="p"
            className="text-base font-normal text-grey-600 mb-4 mt-4"
          >
            Welcome back! Please enter your details.
          </Text>

          <Box className="input-group mb-4">
            <label htmlFor="email" className="text-sm text-grey-700">
              Email
            </label>
            <Box className="input-icon ">
              <Input
                disabled={false}
                type="email"
                id="email"
                placeholder={"Enter your email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Box>
          </Box>

          <Box className="input-group mb-4">
            <label htmlFor="password" className="text-sm text-grey-700">
              Password
            </label>
            <Box className="input-icon">
              <PasswordInput
                disabled={false}
                id="password"
                className="input-field"
                placeholder={"Enter new password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Box>
          </Box>
          <Button
            className="shadow-button-box-shadow bg-black font-medium mb-4"
            size="md"
            variant="solid"
            type="submit"
          >
            {false ? (
              <>
                <BouncingDotsLoader />
              </>
            ) : (
              <> Login</>
            )}
          </Button>

          <Box className="mb-4">
            <Row align="between">
              <Checkbox
                checked={remember}
                label={"Remember for 30 days"}
                onChange={() => {
                  setRemember(!remember);
                }}
              />
              <Box>
                <Go to={`/${ROUTES.FORGET_PASSWORD}`}>
                  <Text as="p" className="text-sm text-blue-700">
                    Forgot password
                  </Text>
                </Go>
              </Box>
            </Row>
          </Box>
        </form>
      </Box>
      <Box className="absolute bottom-0 w-full ml-5">
        {/* <LangSwitcher /> */}
        <Text className="text-grey-600 text-sm">&copy; Kaucus 2077</Text>
      </Box>
    </Box>
  );
};

export default AuthForm;
