// import { AppDispatch, RootState } from "@/app/stores";
// import { login } from "@/entities/user/model";
// import { useDispatch, useSelector } from "react-redux";

export const useRegister = () => {
  // const dispatch: AppDispatch = useDispatch();
  // const { isLoading } = useSelector((state: RootState) => state.user);
  const registerUser = (email: string, password: string) => {
    console.log(email, password   );
    // dispatch(login({ email, password }));
  };

  // return { registerUser, isLoading };
  return { registerUser };
};
