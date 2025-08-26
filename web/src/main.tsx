import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import App from './App';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminStores from './pages/AdminStores';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';
import { useAuth } from './hooks/useAuth';

const RequireAuth: React.FC<{ roles?: string[]; element: React.ReactElement }> = ({ roles, element }) => {
  const { token, role } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (roles && role && !roles.includes(role)) return <Navigate to="/" replace />;
  return element;
};

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '/admin', element: <RequireAuth roles={["ADMIN"]} element={<AdminDashboard />} /> },
  { path: '/admin/users', element: <RequireAuth roles={["ADMIN"]} element={<AdminUsers />} /> },
  { path: '/admin/stores', element: <RequireAuth roles={["ADMIN"]} element={<AdminStores />} /> },
  { path: '/stores', element: <RequireAuth roles={["USER"]} element={<UserStores />} /> },
  { path: '/owner', element: <RequireAuth roles={["STORE_OWNER"]} element={<OwnerDashboard />} /> },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />);