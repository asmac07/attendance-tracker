import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ReportPage from "./pages/ReportPage.jsx";
import StudentsPage from "./pages/StudentsPage.jsx";

const App = () => {
  const { teacher, loading } = useAuth();

  if (loading) {
    return <p className="p-8 text-slate-600">Loading...</p>;
  }

  const home = <Navigate to="/students" replace />;

  return (
    <Routes>
      <Route path="/register" element={teacher ? home : <RegisterPage />} />
      <Route path="/login" element={teacher ? home : <LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/report" element={<ReportPage />} />
      </Route>

      <Route path="*" element={home} />
    </Routes>
  );
};

export default App;