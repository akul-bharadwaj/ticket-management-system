const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const getAuthHeaders = (includeContentType = false) => {
  const token = localStorage.getItem("ticketflowToken");

  const headers = {};

  if (includeContentType) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

const handleResponse = async (response, fallbackMessage) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || fallbackMessage);
  }

  return data;
};

export const createTicket = async (ticketData) => {
  const response = await fetch(`${API_BASE_URL}/tickets`, {
    method: "POST",
    headers: getAuthHeaders(true),
    body: JSON.stringify(ticketData),
  });

  return handleResponse(response, "Unable to create ticket");
};

export const getTicketsByEmployeeLevel = async (level) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/employee/${level}`,
    {
      headers: getAuthHeaders(),
    }
  );

  return handleResponse(
    response,
    "Unable to retrieve employee tickets"
  );
};

export const processTicket = async (ticketId, processData) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/${ticketId}/process`,
    {
      method: "PATCH",
      headers: getAuthHeaders(true),
      body: JSON.stringify(processData),
    }
  );

  return handleResponse(response, "Unable to process ticket");
};

export const getTicketsByRequester = async () => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/requester/me`,
    {
      headers: getAuthHeaders(),
    }
  );

  return handleResponse(
    response,
    "Unable to retrieve requester tickets"
  );
};

export const closeTicket = async (ticketId, closureData) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/${ticketId}/close`,
    {
      method: "PATCH",
      headers: getAuthHeaders(true),
      body: JSON.stringify(closureData),
    }
  );

  return handleResponse(response, "Unable to close ticket");
};