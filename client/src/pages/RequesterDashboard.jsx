import { useState } from "react";
import { Link } from "react-router-dom";
import {
  closeTicket,
  getTicketsByRequester,
} from "../services/ticketApi";

function RequesterDashboard() {
  const [email, setEmail] = useState("");
  const [tickets, setTickets] = useState([]);
  const [closureComments, setClosureComments] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [closingTicketId, setClosingTicketId] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setError("Requester email is required.");
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      setSuccessMessage("");
      setHasSearched(true);

      const response = await getTicketsByRequester(email.trim());
      setTickets(response.tickets);
    } catch (error) {
      setError(error.message);
      setTickets([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClosureCommentChange = (ticketId, value) => {
    setClosureComments((previousComments) => ({
      ...previousComments,
      [ticketId]: value,
    }));
  };

  const handleCloseTicket = async (ticketId) => {
    try {
      setClosingTicketId(ticketId);
      setError("");
      setSuccessMessage("");

      const response = await closeTicket(ticketId, {
        requesterEmail: email.trim(),
        comment: closureComments[ticketId] || "",
      });

      setSuccessMessage(response.message);

      setTickets((previousTickets) =>
        previousTickets.map((ticket) =>
          ticket._id === ticketId ? response.ticket : ticket
        )
      );

      setClosureComments((previousComments) => ({
        ...previousComments,
        [ticketId]: "",
      }));
    } catch (error) {
      setError(error.message);
    } finally {
      setClosingTicketId("");
    }
  };

  return (
    <main>
      <Link to="/">← Back to Home</Link>

      <h1>Requester Dashboard</h1>
      <p>Enter your email address to view and manage your tickets.</p>

      <form onSubmit={handleSearch} className="requester-search-form">
        <div className="form-group">
          <label htmlFor="requester-email">Requester Email</label>

          <input
            id="requester-email"
            type="email"
            value={email}
            placeholder="name@example.com"
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Searching..." : "View My Tickets"}
        </button>
      </form>

      {successMessage && (
        <p className="success-message">{successMessage}</p>
      )}

      {error && <p className="error-message">{error}</p>}

      {hasSearched && !isLoading && !error && tickets.length === 0 && (
        <p>No tickets were found for this email address.</p>
      )}

      {!isLoading && tickets.length > 0 && (
        <section className="ticket-list">
          {tickets.map((ticket) => (
            <article className="ticket-card" key={ticket._id}>
              <div className="ticket-card-header">
                <h2>{ticket.title}</h2>
                <span className="status-badge">{ticket.status}</span>
              </div>

              <p>{ticket.description}</p>

              <div className="ticket-details">
                <p>
                  <strong>Ticket ID:</strong> {ticket._id}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {new Date(ticket.createdAt).toLocaleString()}
                </p>

                <p>
                  <strong>Last updated:</strong>{" "}
                  {new Date(ticket.updatedAt).toLocaleString()}
                </p>
              </div>

              <section className="history-section">
                <h3>Ticket History</h3>

                {ticket.history.length === 0 ? (
                  <p>No history is available.</p>
                ) : (
                  <div className="history-list">
                    {ticket.history.map((entry, index) => (
                      <div
                        className="history-entry"
                        key={`${ticket._id}-${index}`}
                      >
                        <p>
                          <strong>{entry.action}</strong> — {entry.level}
                        </p>

                        <p>
                          By {entry.actor.name} ({entry.actor.id})
                        </p>

                        {entry.comment && <p>{entry.comment}</p>}

                        <small>
                          {new Date(entry.timestamp).toLocaleString()}
                        </small>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {ticket.status === "Resolved" && (
                <section className="closure-section">
                  <h3>Confirm Closure</h3>

                  <div className="form-group">
                    <label htmlFor={`closure-comment-${ticket._id}`}>
                      Comment
                    </label>

                    <textarea
                      id={`closure-comment-${ticket._id}`}
                      rows="3"
                      placeholder="Optional closure comment"
                      value={closureComments[ticket._id] || ""}
                      onChange={(event) =>
                        handleClosureCommentChange(
                          ticket._id,
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <button
                    type="button"
                    disabled={closingTicketId === ticket._id}
                    onClick={() => handleCloseTicket(ticket._id)}
                  >
                    {closingTicketId === ticket._id
                      ? "Closing..."
                      : "Confirm Closure"}
                  </button>
                </section>
              )}

              {ticket.status === "Closed" && (
                <p className="closed-message">
                  This ticket has been closed.
                </p>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default RequesterDashboard;