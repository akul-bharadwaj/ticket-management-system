import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createTicket } from "../services/ticketApi";

const initialFormData = {
  title: "",
  description: "",
  phoneNo: "",
};

function CreateTicketPage() {
  const { user } = useAuth();

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [createdTicketId, setCreatedTicketId] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      setMessage("");
      setCreatedTicketId("");

      const response = await createTicket({
        title: formData.title.trim(),
        description: formData.description.trim(),
        phoneNo: formData.phoneNo.trim(),
      });

      setMessage(response.message);
      setCreatedTicketId(response.ticket._id);
      setFormData(initialFormData);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <Link to="/">← Back to Home</Link>

      <h1>Create Ticket</h1>

      <p>
        Creating ticket as <strong>{user.name}</strong> ({user.email})
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Ticket Title</label>

          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phoneNo">Phone Number</label>

          <input
            id="phoneNo"
            name="phoneNo"
            type="tel"
            value={formData.phoneNo}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Ticket"}
        </button>
      </form>

      {message && (
        <div className="response-message">
          <p>{message}</p>

          {createdTicketId && (
            <>
              <p>
                <strong>Ticket ID:</strong> {createdTicketId}
              </p>

              <Link to="/requester">View My Tickets</Link>
            </>
          )}
        </div>
      )}
    </main>
  );
}

export default CreateTicketPage;