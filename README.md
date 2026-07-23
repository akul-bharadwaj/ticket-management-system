# TicketFlow — Ticket Management System

TicketFlow is a full-stack MERN application for managing a secure, multi-level ticket workflow.

Requesters create and track tickets, employees process tickets through assigned levels, and administrators create and manage system user accounts.

## Features

### Authentication and Authorization

- Secure email and password login
- Password hashing using bcrypt
- JSON Web Token authentication
- Protected frontend routes
- Protected backend API endpoints
- Role-based access control
- Authentication restored after refreshing the browser
- Secure logout functionality
- User identity derived from the authenticated token

### Administrator Features

- Secure administrator dashboard
- Create requester accounts
- Create employee accounts
- Assign employees to Level 1, Level 2 or Level 3
- Prevent non-admin users from creating accounts
- Public user registration is disabled

### Requester Features

- Log in using an administrator-created account
- Create tickets with a title, description and phone number
- Automatically use the authenticated requester’s name and email
- View only tickets created by their own account
- View the current ticket status
- View the complete processing history
- Confirm closure after a ticket is resolved
- Close only tickets created by their own account

### Employee Features

- Access only the employee dashboard assigned to their account
- View tickets belonging to their employee level
- Process tickets through Level 1, Level 2 and Level 3
- Forward tickets to the next processing level
- Resolve tickets directly when appropriate
- Add optional processing comments
- Automatically record the authenticated employee’s identity
- Prevent employees from accessing another employee level

## User Roles

### Administrator

The administrator creates requester and employee accounts.

### Requester

The requester creates tickets, tracks progress and confirms closure after resolution.

### Employee

Employees process tickets at their assigned level:

- Level 1
- Level 2
- Level 3

## Ticket Workflow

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

A ticket may also be resolved directly at an earlier employee level when further processing is not required.

## Ticket History

Each ticket action records:

- Processing level
- Authenticated actor ID
- Actor name
- Action performed
- Optional comment
- Timestamp

Possible actions include:

```text
Created
Processed
Resolved
Closed
```

## Technologies Used

### Frontend

- React
- React Router
- React Context API
- JavaScript
- Vite
- CSS
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- CORS
- dotenv
- Nodemon

## Project Structure

```text
ticket-management-system/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CreateTicketPage.jsx
│   │   │   ├── EmployeeDashboard.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── RequesterDashboard.jsx
│   │   ├── services/
│   │   │   ├── adminApi.js
│   │   │   ├── authApi.js
│   │   │   └── ticketApi.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   └── ticketController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Ticket.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   └── ticketRoutes.js
│   ├── scripts/
│   │   ├── seedAdmin.js
│   │   └── seedEmployees.js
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

## 1. Clone the Repository

```bash
git clone https://github.com/akul-bharadwaj/ticket-management-system.git
cd ticket-management-system
```

## 2. Configure the Backend

Navigate to the server folder:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_LONG_RANDOM_SECRET
JWT_EXPIRES_IN=1d

ADMIN_NAME=TicketFlow Admin
ADMIN_EMAIL=YOUR_ADMIN_EMAIL
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD

EMPLOYEE_SEED_PASSWORD=YOUR_EMPLOYEE_SEED_PASSWORD
```

For a local MongoDB database:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ticket_management
```

Generate a random JWT secret using:

```bash
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

## 3. Seed the Administrator Account

Run:

```bash
npm run seed:admin
```

This creates the administrator account using the values stored in the server `.env` file.

Running the script again will not create a duplicate administrator.

## 4. Seed Demo Employee Accounts

Run:

```bash
npm run seed:employees
```

This creates demo employee accounts for:

- Level 1
- Level 2
- Level 3

The employee password is taken from:

```env
EMPLOYEE_SEED_PASSWORD
```

Running the script again will skip accounts that already exist.

## 5. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

Health-check endpoint:

```text
http://localhost:5000/api/health
```

## 6. Configure the Frontend

Open another terminal and navigate to the client folder:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend normally runs at:

```text
http://localhost:5173
```

## Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Application home page |
| `/login` | Public | User login |
| `/admin` | Administrator | Create requester and employee accounts |
| `/create-ticket` | Requester | Create a new ticket |
| `/requester` | Requester | View and close requester tickets |
| `/employee/1` | Level 1 employee | Level 1 ticket queue |
| `/employee/2` | Level 2 employee | Level 2 ticket queue |
| `/employee/3` | Level 3 employee | Level 3 ticket queue |

## API Endpoints

### Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Log in |
| `GET` | `/api/auth/me` | Authenticated | Retrieve current user |

Public registration is disabled. Accounts are created by an administrator.

### Administrator

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/admin/users` | Administrator | Create requester or employee account |

### Tickets

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/tickets` | Requester | Create a ticket |
| `GET` | `/api/tickets/requester/me` | Requester | View own tickets |
| `GET` | `/api/tickets/employee/:level` | Matching employee level | View assigned queue |
| `PATCH` | `/api/tickets/:id/process` | Employee | Forward or resolve a ticket |
| `PATCH` | `/api/tickets/:id/close` | Original requester | Confirm ticket closure |

## Security Rules

- Passwords are never stored as plain text.
- Authentication tokens are required for protected endpoints.
- Requesters can access only their own tickets.
- Employees can access only their assigned level.
- Employee identities cannot be supplied or modified through the frontend.
- Only administrators can create user accounts.
- `.env` files are excluded from Git.
- MongoDB credentials, JWT secrets and passwords must never be committed.

## Available Scripts

### Server

```bash
npm run dev
npm start
npm run seed:admin
npm run seed:employees
```

### Client

```bash
npm run dev
npm run build
npm run preview
```