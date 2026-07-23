import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createUserByAdmin } from "../services/adminApi";

const initialFormData = {
  name: "",
  email: "",
  password: "",
  role: "requester",
  employeeLevel: "1",
};

function AdminDashboard() {
  const { user } = useAuth();

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [createdUser, setCreatedUser] = useState(null);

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
      setError("");
      setSuccessMessage("");
      setCreatedUser(null);

      const userData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
      };

      if (formData.role === "employee") {
        userData.employeeLevel = Number(formData.employeeLevel);
      }

      const response = await createUserByAdmin(userData);

      setSuccessMessage(response.message);
      setCreatedUser(response.user);
      setFormData(initialFormData);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <h1>Admin Dashboard</h1>

      <p>
        Signed in as <strong>{user.name}</strong> ({user.email})
      </p>

      <section className="admin-form-section">
        <h2>Create User Account</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="admin-user-name">Name</label>

            <input
              id="admin-user-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-user-email">Email</label>

            <input
              id="admin-user-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-user-password">
              Temporary Password
            </label>

            <input
              id="admin-user-password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-user-role">Role</label>

            <select
              id="admin-user-role"
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="requester">Requester</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          {formData.role === "employee" && (
            <div className="form-group">
              <label htmlFor="employee-level">Employee Level</label>

              <select
                id="employee-level"
                name="employeeLevel"
                value={formData.employeeLevel}
                onChange={handleChange}
              >
                <option value="1">Level 1</option>
                <option value="2">Level 2</option>
                <option value="3">Level 3</option>
              </select>
            </div>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Account"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {successMessage && (
          <div className="success-message">
            <p>{successMessage}</p>

            {createdUser && (
              <p>
                <strong>{createdUser.name}</strong> — {createdUser.role}
                {createdUser.employeeLevel
                  ? `, Level ${createdUser.employeeLevel}`
                  : ""}
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;