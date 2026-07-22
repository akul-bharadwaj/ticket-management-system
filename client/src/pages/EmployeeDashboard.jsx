import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getTicketsByEmployeeLevel,
  processTicket,
} from "../services/ticketApi";

function EmployeeDashboard() {
  const { level } = useParams();

  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [processingTicketId, setProcessingTicketId] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
  });

  const [ticketActions, setTicketActions] = useState({});

  const isValidLevel = ["1", "2", "3"].includes(level);

  const nextStatusOptions = {
    1: ["Level 2", "Resolved"],
    2: ["Level 3", "Resolved"],
    3: ["Resolved"],
  };

  useEffect(() => {
    setEmployee({
      id: `EMP-L${level}-001`,
      name: `Level ${level} Employee`,
    });

    const fetchTickets = async () => {
      if (!isValidLevel) {
        setError("Employee level must be 1, 2 or 3.");
        setIsLoading(false);
        return;
      }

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
  }, [level, isValidLevel]);

  const handleEmployeeChange = (event) => {
    const { name, value } = event.target;

    setEmployee((previousEmployee) => ({
      ...previousEmployee,
      [name]: value,
    }));
  };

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
    if (!employee.id.trim() || !employee.name.trim()) {
      setError("Employee ID and employee name are required.");
      return;
    }

    const ticketAction = ticketActions[ticketId] || {};

    const processData = {
      employeeLevel: Number(level),
      actor: {
        id: employee.id,
        name: employee.name,
      },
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

      // The ticket has moved out of the current employee queue.
      setTickets((previousTickets) =>
        previousTickets.filter((ticket) => ticket._id !== ticketId)
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setProcessingTicketId("");
    }
  };

  if (!isValidLevel) {
    return (
      <main>
        <Link to="/">← Back to Home</Link>
        <h1>Invalid Employee Level</h1>
        <p>Please select Level 1, Level 2 or Level 3.</p>
      </main>
    );
  }

  return (
    <main>
      <Link to="/">← Back to Home</Link>

      <h1>Level {level} Employee Dashboard</h1>
      <p>View and process tickets assigned to Level {level}.</p>

      <div className="level-navigation">
        <Link to="/employee/1">Level 1</Link>
        <Link to="/employee/2">Level 2</Link>
        <Link to="/employee/3">Level 3</Link>
      </div>

      <section className="employee-details">
        <h2>Employee Details</h2>

        <div className="form-group">
          <label htmlFor="employee-id">Employee ID</label>
          <input
            id="employee-id"
            name="id"
            type="text"
            value={employee.id}
            onChange={handleEmployeeChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="employee-name">Employee Name</label>
          <input
            id="employee-name"
            name="name"
            type="text"
            value={employee.name}
            onChange={handleEmployeeChange}
          />
        </div>
      </section>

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