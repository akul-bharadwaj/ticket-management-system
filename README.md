# TicketFlow — Ticket Management System

TicketFlow is a full-stack MERN application for managing a multi-level ticket workflow.

A requester can create a ticket, employees can process it through Level 1, Level 2 and Level 3, and the requester can confirm closure after the ticket has been resolved.

## Features

### Requester Features

- Create a ticket with a title, description and contact details
- Search for tickets using the requester email address
- View the current status of each ticket
- View the complete ticket-processing history
- Confirm closure after a ticket has been resolved

### Employee Features

- View tickets assigned to a specific employee level
- Process tickets through Level 1, Level 2 and Level 3
- Forward tickets to the next processing level
- Resolve tickets directly when appropriate
- Add an optional processing comment
- Record employee ID, employee name and processing timestamp

### Workflow

```text
Created
   ↓
Level 1
   ↓
Level 2
   ↓
Level 3
   ↓
Resolved
   ↓
Closed
```

A ticket can also be resolved directly at an earlier employee level when no further processing is required.

## Technologies Used

### Frontend

- React
- React Router
- JavaScript
- Vite
- CSS
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv
- Nodemon

## Project Structure

```text
ticket-management-system/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── ticketController.js
│   ├── models/
│   │   └── Ticket.js
│   ├── routes/
│   │   └── ticketRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Setup and Run Instructions

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Git
- MongoDB locally or a MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ticket-management-system.git
cd ticket-management-system
```

Replace `YOUR_USERNAME` with your GitHub username.

### 2. Configure the Backend

Navigate to the backend folder:

```bash
cd server
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

For a local MongoDB database, the connection string can be:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ticket_management
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

The health-check endpoint is:

```text
http://localhost:5000/api/health
```

### 3. Configure the Frontend

Open another terminal and navigate to the frontend folder:

```bash
cd client
```

Install the dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

## Main Application Routes

| Route | Purpose |
|---|---|
| `/` | Application home page |
| `/create-ticket` | Create a new ticket |
| `/requester` | Search and manage requester tickets |
| `/employee/1` | Level 1 employee dashboard |
| `/employee/2` | Level 2 employee dashboard |
| `/employee/3` | Level 3 employee dashboard |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Check backend status |
| `POST` | `/api/tickets` | Create a ticket |
| `GET` | `/api/tickets/employee/:level` | List tickets for an employee level |
| `GET` | `/api/tickets/requester/:email` | List tickets created by a requester |
| `PATCH` | `/api/tickets/:id/process` | Process, forward or resolve a ticket |
| `PATCH` | `/api/tickets/:id/close` | Confirm ticket closure |

## Ticket History

Each ticket action records:

- Processing level
- Employee or requester details
- Action performed
- Optional comment
- Timestamp

## Environment Variables

Environment files are excluded from Git using `.gitignore`.

Do not commit MongoDB credentials or other sensitive configuration values to the repository.