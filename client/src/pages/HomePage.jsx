import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <p className="eyebrow">Full-Stack Ticket Workflow</p>

        <h1>Manage support tickets from creation to closure</h1>

        <p className="hero-description">
          Create tickets, process them through multiple employee levels,
          resolve issues and confirm closure through one central application.
        </p>

        <div className="hero-actions">
          <Link to="/create-ticket" className="primary-link-button">
            Create a Ticket
          </Link>

          <Link to="/requester" className="secondary-link-button">
            View My Tickets
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card">
          <span className="feature-number">01</span>
          <h2>Create</h2>
          <p>Requesters submit issues with their contact details.</p>
        </article>

        <article className="feature-card">
          <span className="feature-number">02</span>
          <h2>Process</h2>
          <p>Employees handle tickets through Level 1, Level 2 and Level 3.</p>
        </article>

        <article className="feature-card">
          <span className="feature-number">03</span>
          <h2>Track</h2>
          <p>Every action, employee, comment and timestamp is recorded.</p>
        </article>

        <article className="feature-card">
          <span className="feature-number">04</span>
          <h2>Close</h2>
          <p>The requester confirms closure after the issue is resolved.</p>
        </article>
      </section>

      <section className="employee-access">
        <h2>Employee Access</h2>

        <div className="employee-level-links">
          <Link to="/employee/1">Level 1 Dashboard</Link>
          <Link to="/employee/2">Level 2 Dashboard</Link>
          <Link to="/employee/3">Level 3 Dashboard</Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;