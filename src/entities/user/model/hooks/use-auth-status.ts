import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/lib";
import { selectAuthStatus } from "../user-slice";

export const useAuthStatus = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);

  // useEffect(() => {
  //   if (!user) {
  //     dispatch(getUser());
  //   }
  // }, [dispatch, user]);

  // return { user, isLoading };
};
