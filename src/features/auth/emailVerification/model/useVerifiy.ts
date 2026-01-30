import { AppDispatch, RootState } from "@/app/stores";
import { useDispatch, useSelector } from "react-redux";

export const useVerifiy = () => {
  const dispatch: AppDispatch = useDispatch();
  const { isLoading } = useSelector((state: RootState) => state.user);
  const verifycode = (email: string, code: string) => {};

  return { verifycode, isLoading };
};
