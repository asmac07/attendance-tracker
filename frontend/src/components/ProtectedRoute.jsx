import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Navbar from "./Navbar.jsx";

const ProtectedRoute = () => {
  const { teacher } = useAuth();

  if (!teacher) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-page text-slate-900 lg:flex">
      <Navbar />
      <main className="min-w-0 flex-1 p-4 sm:p-8 lg:p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default ProtectedRoute;