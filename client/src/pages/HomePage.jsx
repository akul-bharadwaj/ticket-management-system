import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <h1>Ticket Management System</h1>
      <p>Create, process, resolve and close support tickets.</p>

      <nav>
        <Link to="/create-ticket">Create Ticket</Link>
        {" | "}
        <Link to="/requester">Requester Dashboard</Link>
        {" | "}
        <Link to="/employee/1">Employee Dashboard</Link>
      </nav>
    </main>
  );
}

export default HomePage;