import React, { useEffect } from "react";
import { Snackbar } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { clearNotification } from "../store/slices/notificationSlice"; // ✅ CORRIGÉ

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const notification = useSelector(
    (state: RootState) => state.notification.notification
  ); // ✅ CORRIGÉ

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        dispatch(clearNotification());
      }, notification.duration || 4000);

      return () => clearTimeout(timer);
    }
  }, [notification, dispatch]);

  return (
    <Snackbar
      visible={!!notification}
      onDismiss={() => dispatch(clearNotification())}
      style={{
        backgroundColor:
          notification?.type === "error"
            ? "#f44336"
            : notification?.type === "success"
            ? "#4caf50"
            : notification?.type === "warning"
            ? "#ff9800"
            : "#2196f3",
      }}
      action={{
        label: "OK",
        onPress: () => dispatch(clearNotification()),
      }}
    >
      {notification?.message}
    </Snackbar>
  );
};

export default GlobalSnackbar;
