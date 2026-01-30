import { AppDispatch, RootState } from "@/app/stores";
import { useDispatch, useSelector } from "react-redux";

export const useForgetPassword = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isLoading } = useSelector((state: RootState) => state.user);
  const sendResetLink = (email: string, code: string) => {};

  return { sendResetLink, isLoading };
};
