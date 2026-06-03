import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout";
import Operators from "../pages/Operators";
import Tasks from "../pages/Tasks";
import ScannedBooklets from "../pages/ScannedBooklets";
import Reports from "../pages/Reports";
import Admins from "../pages/Admins";


export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LoginPage />} />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />


      <Route
        path="/operators"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Operators />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Tasks />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/scanned-booklets"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ScannedBooklets />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Reports />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admins"
        element={
          <ProtectedRoute allowedRoles={['SuperAdmin']}>
            <MainLayout>
              <Admins />
            </MainLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}