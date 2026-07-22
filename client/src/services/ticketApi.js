const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const createTicket = async (ticketData) => {
  const response = await fetch(`${API_BASE_URL}/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticketData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to create ticket");
  }

  return data;
};

export const getTicketsByEmployeeLevel = async (level) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/employee/${level}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to retrieve employee tickets");
  }

  return data;
};

export const processTicket = async (ticketId, processData) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/${ticketId}/process`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(processData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to process ticket");
  }

  return data;
};

export const getTicketsByRequester = async (email) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/requester/${encodeURIComponent(email)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to retrieve requester tickets");
  }

  return data;
};

export const closeTicket = async (ticketId, closureData) => {
  const response = await fetch(
    `${API_BASE_URL}/tickets/${ticketId}/close`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(closureData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to close ticket");
  }

  return data;
};