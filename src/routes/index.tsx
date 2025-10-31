import { Suspense, lazy } from "react";
import { Spin } from "antd";
import type { RouteObject } from "react-router";
import { AuthGuard } from "../components/AuthGuard";
import { GuestGuard } from "../components/GuestGuard";

const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Register"));
const Home = lazy(() => import("../pages/home"));
const Profile = lazy(() => import("../pages/profile"));
const Posts = lazy(() => import("../pages/posts"));
const MyPosts = lazy(() => import("../pages/posts/MyPosts"));
const Users = lazy(() => import("../pages/users"));
const Roles = lazy(() => import("../pages/roles"));
const Error404 = lazy(() => import("../pages/errors/Error404"));

// 🎯 RUTAS PÚBLICAS - Accesibles sin autenticación
const publicRoutes: RouteObject[] = [
  {
    path: "/authentication",
    children: [
      {
        path: "login",
        element: (
          <GuestGuard>
            <Suspense fallback={<Spin size="large" />}>
              <Login />
            </Suspense>
          </GuestGuard>
        ),
      },
      {
        path: "register",
        element: (
          <GuestGuard>
            <Suspense fallback={<Spin size="large" />}>
              <Register />
            </Suspense>
          </GuestGuard>
        ),
      },
    ],
  },
];

// 🔐 RUTAS PROTEGIDAS - Requieren autenticación
const protectedRoutes: RouteObject[] = [
  {
    path: "/",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <Home />
        </Suspense>
      </AuthGuard>
    ),
  },
  // {
  //   path: "/dashboard",
  //   element: (
  //     <AuthGuard>
  //       <Suspense fallback={<Spin size="large" />}>
  //         <Dashboard />
  //       </Suspense>
  //     </AuthGuard>
  //   ),
  // },
  {
    path: "/profile",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <Profile />
        </Suspense>
      </AuthGuard>
    ),
  },
  // 📝 Rutas de Posts
  {
    path: "/posts",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <Posts />
        </Suspense>
      </AuthGuard>
    ),
  },
  {
    path: "/my-posts",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <MyPosts />
        </Suspense>
      </AuthGuard>
    ),
  },
  // 👥 Rutas de Administración (solo usuarios con permisos)
  {
    path: "/users",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <Users />
        </Suspense>
      </AuthGuard>
    ),
  },
  {
    path: "/roles",
    element: (
      <AuthGuard>
        <Suspense fallback={<Spin size="large" />}>
          <Roles />
        </Suspense>
      </AuthGuard>
    ),
  },
];

// 🎯 Ruta 404
const errorRoute: RouteObject = {
  path: "*",
  element: (
    <Suspense fallback={<Spin size="large" />}>
      <Error404 />
    </Suspense>
  ),
};

// 🏁 Combinar todas las rutas
const routes: RouteObject[] = [...publicRoutes, ...protectedRoutes, errorRoute];

export default routes;
