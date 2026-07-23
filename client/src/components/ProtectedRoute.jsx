import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({
  children,
  allowedRoles = [],
  requiredEmployeeLevel = null,
}) {
  const location = useLocation();
  const {
    user,
    isAuthenticated,
    isAuthLoading,
  } = useAuth();

  if (isAuthLoading) {
    return (
      <main>
        <p>Checking authentication...</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  if (
    requiredEmployeeLevel !== null &&
    user.employeeLevel !== requiredEmployeeLevel
  ) {
    return (
      <Navigate
        to={`/employee/${user.employeeLevel}`}
        replace
      />
    );
  }

  return children;
}

export default ProtectedRoute;