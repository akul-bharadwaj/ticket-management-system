import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { user, isAuthenticated, isAuthLoading } = useAuth();

  return (
    <main className="home-page">
      <section className="hero-section">
        <p className="eyebrow">Full-Stack Ticket Workflow</p>

        <h1>Manage support tickets from creation to closure</h1>

        <p className="hero-description">
          Create tickets, process them through multiple employee levels,
          resolve issues and confirm closure through one central application.
        </p>

        {!isAuthLoading && (
          <div className="hero-actions">
            {!isAuthenticated && (
               <Link to="/login" className="primary-link-button">
                  Login
               </Link>
            )}

            {isAuthenticated && user.role === "requester" && (
              <>
                <Link
                  to="/create-ticket"
                  className="primary-link-button"
                >
                  Create a Ticket
                </Link>

                <Link
                  to="/requester"
                  className="secondary-link-button"
                >
                  View My Tickets
                </Link>
              </>
            )}

            {isAuthenticated && user.role === "employee" && (
              <Link
                to={`/employee/${user.employeeLevel}`}
                className="primary-link-button"
              >
                Open Level {user.employeeLevel} Dashboard
              </Link>
            )}
          </div>
        )}
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <span className="feature-number">01</span>
          <h2>Create</h2>
          <p>
            Authenticated requesters submit issues with their contact
            details.
          </p>
        </article>

        <article className="feature-card">
          <span className="feature-number">02</span>
          <h2>Process</h2>
          <p>
            Authorised employees process tickets at their assigned level.
          </p>
        </article>

        <article className="feature-card">
          <span className="feature-number">03</span>
          <h2>Track</h2>
          <p>
            Every action, employee, comment and timestamp is recorded.
          </p>
        </article>

        <article className="feature-card">
          <span className="feature-number">04</span>
          <h2>Close</h2>
          <p>
            Only the original requester can confirm closure after
            resolution.
          </p>
        </article>
      </section>

      <section className="employee-access">
        <h2>Role-Based Access</h2>

        <p>
          Requesters can create and manage their own tickets. Employees
          can access only the processing queue assigned to their account.
        </p>
      </section>
    </main>
  );
}

export default HomePage;