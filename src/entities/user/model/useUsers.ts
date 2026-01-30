// features/auth/model/useAuth.ts
import { useUsersStore } from "./userStore";

export const useUsers = () => {
  const {
    setUsers,
    addUser,
    addError,
    errors,
    clearErrors,
    getActiveUsers,
    getAdmins,
    getMembers,
    getPendingUsers,
    getSuperAdmins,
    isLoading,
    removeUser,
    setLoading,
    updateUser,
    users,
  } = useUsersStore();
  return {
    setUsers,
    addUser,
    addError,
    errors,
    clearErrors,
    getActiveUsers,
    getAdmins,
    getMembers,
    getPendingUsers,
    getSuperAdmins,
    isLoading,
    removeUser,
    setLoading,
    updateUser,
    users,
  };
};
