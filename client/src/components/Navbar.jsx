import { NavLink } from "react-router-dom";

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active-nav-link" : "nav-link";

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        TicketFlow
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/create-ticket" className={getLinkClass}>
          Create Ticket
        </NavLink>

        <NavLink to="/requester" className={getLinkClass}>
          Requester
        </NavLink>

        <NavLink to="/employee/1" className={getLinkClass}>
          Employees
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;