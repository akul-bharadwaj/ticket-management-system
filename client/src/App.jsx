import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CreateTicketPage from "./pages/CreateTicketPage";
import RequesterDashboard from "./pages/RequesterDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import HelpAssistant from "./components/HelpAssistant";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-ticket"
          element={
            <ProtectedRoute allowedRoles={["requester"]}>
              <CreateTicketPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requester"
          element={
            <ProtectedRoute allowedRoles={["requester"]}>
              <RequesterDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/1"
          element={
            <ProtectedRoute
              allowedRoles={["employee"]}
              requiredEmployeeLevel={1}
            >
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/2"
          element={
            <ProtectedRoute
              allowedRoles={["employee"]}
              requiredEmployeeLevel={2}
            >
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/3"
          element={
            <ProtectedRoute
              allowedRoles={["employee"]}
              requiredEmployeeLevel={3}
            >
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NavigateToHome />} />
      </Routes>

      <HelpAssistant />
    </BrowserRouter>
  );
}

function NavigateToHome() {
  return (
    <main>
      <h1>Page Not Found</h1>
      <p>The requested page does not exist.</p>
    </main>
  );
}

export default App;