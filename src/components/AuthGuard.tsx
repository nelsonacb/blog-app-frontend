import { type ReactNode, useEffect } from "react";
import { Navigate, useLocation } from "react-router";
import { Spin } from "antd";
import { useAuth } from "../store/authStore";

interface AuthGuardProps {
  children: ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const { isAuthenticated, isLoading, user, initializeAuth } = useAuth();
  const location = useLocation();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return isAuthenticated && user ? (
    <>{children}</>
  ) : (
    <Navigate to="/authentication/login" state={{ from: location }} replace />
  );
};
