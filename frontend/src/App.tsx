
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import Landing from "./components/Landing";
import UploadForm from "./components/upload/UploadForm";
import QueryPage from "./components/QueryPage";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import AccessDenied from "./components/AccessDenied.tsx";
import SuperAdminDashboard from "./components/SuperAdmin/SuperAdminDashboard.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route
          path="/upload"
          element={
            <ProtectedRoute allowedRoles={["superadmin", "admin", "manager"]}>
              <UploadForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/superadmin"
          element={
            <ProtectedRoute allowedRoles={["superadmin"]}>
              <SuperAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/query" element={<QueryPage />} />
        <Route path="/access-denied" element={<AccessDenied />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
