import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();

  const {
    user,
    isAuthenticated,
    isAuthLoading,
    logout,
  } = useAuth();

  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active-nav-link" : "nav-link";

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        TicketFlow
      </NavLink>

      {!isAuthLoading && (
        <nav className="nav-links">
          {!isAuthenticated && (
            <NavLink to="/login" className={getLinkClass}>
               Login
            </NavLink>
          )}

          {isAuthenticated && user.role === "requester" && (
            <>
              <NavLink to="/create-ticket" className={getLinkClass}>
                Create Ticket
              </NavLink>

              <NavLink to="/requester" className={getLinkClass}>
                My Tickets
              </NavLink>
            </>
          )}

          {isAuthenticated && user.role === "employee" && (
            <NavLink
              to={`/employee/${user.employeeLevel}`}
              className={getLinkClass}
            >
              Level {user.employeeLevel} Dashboard
            </NavLink>
          )}

          {isAuthenticated && user.role === "admin" && (
            <NavLink to="/admin" className={getLinkClass}>
                Admin Dashboard
            </NavLink>
          )}

          {isAuthenticated && (
            <>
              <span className="nav-user">
                {user.name}
              </span>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}

export default Navbar;