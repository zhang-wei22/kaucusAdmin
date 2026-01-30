import { AppDispatch, RootState } from "@/app/stores";
import { useDispatch, useSelector } from "react-redux";

export const useSetNewPassword = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isLoading } = useSelector((state: RootState) => state.user);
  const setNewPassword = (email: string, code: string) => {};

  return { setNewPassword, isLoading };
};
