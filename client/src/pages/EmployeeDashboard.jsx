import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  getTicketsByEmployeeLevel,
  processTicket,
} from "../services/ticketApi";

function EmployeeDashboard() {
  const { user } = useAuth();
  const level = user.employeeLevel;

  const [tickets, setTickets] = useState([]);
  const [ticketActions, setTicketActions] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [processingTicketId, setProcessingTicketId] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const nextStatusOptions = {
    1: ["Level 2", "Resolved"],
    2: ["Level 3", "Resolved"],
    3: ["Resolved"],
  };

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setIsLoading(true);
        setError("");
        setSuccessMessage("");

        const response = await getTicketsByEmployeeLevel(level);
        setTickets(response.tickets);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, [level]);

  const handleTicketActionChange = (ticketId, field, value) => {
    setTicketActions((previousActions) => ({
      ...previousActions,
      [ticketId]: {
        ...previousActions[ticketId],
        [field]: value,
      },
    }));
  };

  const handleProcessTicket = async (ticketId) => {
    const ticketAction = ticketActions[ticketId] || {};

    const processData = {
      targetStatus:
        ticketAction.targetStatus || nextStatusOptions[level][0],
      comment: ticketAction.comment || "",
    };

    try {
      setProcessingTicketId(ticketId);
      setError("");
      setSuccessMessage("");

      const response = await processTicket(ticketId, processData);

      setSuccessMessage(response.message);

      setTickets((previousTickets) =>
        previousTickets.filter((ticket) => ticket._id !== ticketId)
      );

      setTicketActions((previousActions) => {
        const updatedActions = { ...previousActions };
        delete updatedActions[ticketId];
        return updatedActions;
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setProcessingTicketId("");
    }
  };

  return (
    <main>
      <Link to="/">← Back to Home</Link>

      <h1>Level {level} Employee Dashboard</h1>

      <p>
        Signed in as <strong>{user.name}</strong> ({user.email})
      </p>

      <p>
        View and process tickets assigned to Level {level}.
      </p>

      {successMessage && (
        <p className="success-message">{successMessage}</p>
      )}

      {error && <p className="error-message">{error}</p>}

      {isLoading && <p>Loading tickets...</p>}

      {!isLoading && !error && tickets.length === 0 && (
        <p>No tickets are currently assigned to Level {level}.</p>
      )}

      {!isLoading && tickets.length > 0 && (
        <section className="ticket-list">
          {tickets.map((ticket) => {
            const currentAction = ticketActions[ticket._id] || {};

            return (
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
                    <strong>Requester:</strong> {ticket.createdBy.name}
                  </p>

                  <p>
                    <strong>Email:</strong> {ticket.createdBy.email}
                  </p>

                  <p>
                    <strong>Phone:</strong> {ticket.createdBy.phoneNo}
                  </p>

                  <p>
                    <strong>Created:</strong>{" "}
                    {new Date(ticket.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="processing-form">
                  <div className="form-group">
                    <label htmlFor={`status-${ticket._id}`}>
                      Move Ticket To
                    </label>

                    <select
                      id={`status-${ticket._id}`}
                      value={
                        currentAction.targetStatus ||
                        nextStatusOptions[level][0]
                      }
                      onChange={(event) =>
                        handleTicketActionChange(
                          ticket._id,
                          "targetStatus",
                          event.target.value
                        )
                      }
                    >
                      {nextStatusOptions[level].map((status) => (
                        <option value={status} key={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor={`comment-${ticket._id}`}>
                      Comment
                    </label>

                    <textarea
                      id={`comment-${ticket._id}`}
                      rows="3"
                      value={currentAction.comment || ""}
                      placeholder="Optional processing comment"
                      onChange={(event) =>
                        handleTicketActionChange(
                          ticket._id,
                          "comment",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <button
                    type="button"
                    disabled={processingTicketId === ticket._id}
                    onClick={() => handleProcessTicket(ticket._id)}
                  >
                    {processingTicketId === ticket._id
                      ? "Processing..."
                      : "Process Ticket"}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default EmployeeDashboard;