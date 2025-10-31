import { BrowserRouter as Router, useRoutes } from "react-router";
import { ConfigProvider, App as AntdApp } from "antd";
import { useEffect } from "react";
import { useAuth } from "./store/authStore";
import { AppLayout } from "./components/menu/Layout";
import routes from "./routes";

const AppContent = () => {
  const routing = useRoutes(routes);
  const { initializeAuth } = useAuth();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return routing;
};

const AppWithLayout = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AppContent />;
  }

  return (
    <AppLayout>
      <AppContent />
    </AppLayout>
  );
};

export const App = () => {
  return (
    <ConfigProvider>
      <AntdApp>
        <Router>
          <AppWithLayout />
        </Router>
      </AntdApp>
    </ConfigProvider>
  );
};
