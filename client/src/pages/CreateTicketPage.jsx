import { useState } from "react";
import { Link } from "react-router-dom";
import { createTicket } from "../services/ticketApi";

const initialFormData = {
  title: "",
  description: "",
  name: "",
  email: "",
  phoneNo: "",
};

function CreateTicketPage() {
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

    setIsSubmitting(true);
    setMessage("");
    setCreatedTicketId("");

    const ticketData = {
      title: formData.title,
      description: formData.description,
      createdBy: {
        name: formData.name,
        email: formData.email,
        phoneNo: formData.phoneNo,
      },
    };

    try {
      const response = await createTicket(ticketData);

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
      <p>Enter the issue and requester details below.</p>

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
          <label htmlFor="name">Requester Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Requester Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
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
            <p>
              <strong>Ticket ID:</strong> {createdTicketId}
            </p>
          )}
        </div>
      )}
    </main>
  );
}

export default CreateTicketPage;