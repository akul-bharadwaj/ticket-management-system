const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getHeaders = () => {
  const token = localStorage.getItem("ticketflowToken");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const sendChatMessage = async ({ message, history = [] }) => {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify({
      message,
      history,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "The help assistant is currently unavailable"
    );
  }

  return data;
};