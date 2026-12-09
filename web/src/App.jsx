import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";

const LoginPage = lazy(() => import("./features/auth/pages/LoginPage.jsx"));

const DashboardPage = lazy(() => import("./features/dashboard/pages/DashboardPage.jsx"));

const ComponentLibraryPage = lazy(
  () => import("./features/component-library/pages/ComponentLibraryPage.jsx"),
);

const UsersPage = lazy(() => import("./features/users/pages/UsersPage.jsx"));

const App = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-sm text-slate-500">Loading page...</p>
        </div>
      }
    >
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            <Route path="/component-library" element={<ComponentLibraryPage />} />

            <Route path="/users" element={<UsersPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
};

export default App;
