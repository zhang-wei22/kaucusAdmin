import {
  LOGIN,
  LIST_USERS,
  GET_USER_BY_ID,
  LIST_PERMISSIONS,
} from "@/entities/user/api/userApi";
import { useAuth } from "../../model/useAuth";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
  const { loginSuccess, logout } = useAuth();
  const navigate = useNavigate();
  // const dispatch: AppDispatch = useDispatch();
  // const { isLoading, error, success } = useSelector((state: RootState) => state.user);
  const loginUser = async (email: string, password: string) => {
    // dispatch(login({ email, password }));
    const res = await LOGIN({ email, password });
    console.log(res?.csrf_token, "aaaa");
    //dispatch the user information to zustand and store the csrf token to zustand too.
    loginSuccess(res!);
    navigate("/home");
  };

  const listUser = async () => {
    const res = await LIST_USERS();
    console.log(res, "response from users");
    return res;
  };

  const getUserById = async (uid: string) => {
    const res = await GET_USER_BY_ID(uid);

    return res;
  };

  const listPermissions = async () => { };
  
  /**
   * Logout user and redirect to login page
   * Clears authentication state from store and navigates to home/login
   */
  const logoutUser = () => {
    logout();
    navigate("/");
  };

  return { loginUser, logoutUser, listUser, getUserById, listPermissions };
};
