# TicketFlow — Ticket Management System with AI Help Assistant

TicketFlow is a full-stack MERN application for managing a secure, multi-level ticket workflow.

Requesters create and track tickets, employees process tickets through assigned levels, administrators create system user accounts, and a Gemini-powered help assistant guides users through the application.

## Features

### Authentication and Authorization

- Secure email and password login
- Password hashing using bcrypt
- JSON Web Token authentication
- Protected frontend routes
- Protected backend API endpoints
- Role-based access control
- Session restoration after refreshing the browser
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
- View current ticket status
- View the complete processing history
- Confirm closure after a ticket is resolved
- Close only tickets created by their own account

### Employee Features

- Access only the dashboard assigned to their employee level
- View tickets belonging to their processing level
- Process tickets through Level 1, Level 2 and Level 3
- Forward tickets to the next processing level
- Resolve tickets directly when permitted
- Add optional processing comments
- Automatically record the authenticated employee’s identity
- Prevent employees from accessing another employee level

### Gemini AI Help Assistant

- Floating Help button available throughout the application
- Mini chatbot interface with conversation history
- Role-specific welcome messages
- Role-specific preset questions
- Guidance for administrators, requesters and employees
- Explains ticket creation, processing, resolution and closure
- Explains account creation, roles and permissions
- Uses Google Gemini through the backend
- Restricts responses to TicketFlow-related topics
- Supports both authenticated and logged-out users
- Does not expose the Gemini API key to the frontend
- Does not directly create, process, resolve or close tickets

## User Roles

### Administrator

The administrator creates requester and employee accounts.

The administrator can:

- Create requester accounts
- Create employee accounts
- Assign employee levels
- Access the Admin Dashboard

### Requester

The requester creates tickets, tracks their progress and confirms closure after resolution.

The requester can:

- Create tickets
- View their own tickets
- View ticket history
- Confirm closure of resolved tickets

### Employee

Employees process tickets at their assigned level:

- Level 1
- Level 2
- Level 3

Each employee can access only the queue assigned to their account.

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

### Workflow Rules

- A newly created ticket appears in the Level 1 queue.
- Level 1 can move a ticket to Level 2 or Resolved.
- Level 2 can move a ticket to Level 3 or Resolved.
- Level 3 can move a ticket to Resolved.
- Only the original requester can confirm closure.
- A ticket can be closed only after it becomes Resolved.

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

## AI Assistant Architecture

The Gemini integration is handled entirely through the backend.

```text
React Help Assistant
        ↓
POST /api/chat
        ↓
Chat Controller
        ↓
Gemini Service
        ↓
Google Gemini API
```

The implementation includes:

```text
server/
├── controllers/
│   └── chatController.js
├── prompts/
│   └── chatbotPrompt.js
├── routes/
│   └── chatRoutes.js
└── services/
    └── aiService.js
```

### AI Safety and Scope

The assistant:

- Answers only TicketFlow-related questions
- Uses the authenticated user’s role to provide relevant guidance
- Never asks for passwords, tokens, API keys or database credentials
- Cannot access live ticket records
- Cannot perform ticket actions
- Cannot create user accounts
- Does not claim that an action has been completed
- Politely declines unrelated questions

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
- Google Gemini SDK (`@google/genai`)
- CORS
- dotenv
- Nodemon

### Development and Testing

- Git
- GitHub
- Postman
- Google AI Studio
- Visual Studio Code

## Project Structure

```text
ticket-management-system/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HelpAssistant.jsx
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
│   │   │   ├── chatApi.js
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
│   │   ├── chatController.js
│   │   └── ticketController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Ticket.js
│   │   └── User.js
│   ├── prompts/
│   │   └── chatbotPrompt.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── chatRoutes.js
│   │   └── ticketRoutes.js
│   ├── scripts/
│   │   ├── seedAdmin.js
│   │   └── seedEmployees.js
│   ├── services/
│   │   └── aiService.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Setup and Run Instructions

### Prerequisites

Ensure the following are installed or available:

- Node.js
- npm
- Git
- MongoDB locally or a MongoDB Atlas account
- Postman for optional API testing
- Google AI Studio account and Gemini API key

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

Install the dependencies:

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

GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-3.1-flash-lite
```

For a local MongoDB database:

```env
MONGO_URI=mongodb://127.0.0.1:27017/ticket_management
```

Generate a random JWT secret using:

```bash
node -e "console.log(require('node:crypto').randomBytes(64).toString('hex'))"
```

Create a Gemini API key through Google AI Studio and store it only in the backend `.env` file.

Do not place the Gemini API key in the frontend environment file.

## 3. Seed the Administrator Account

Run:

```bash
npm run seed:admin
```

This creates the administrator account using the values stored in the backend `.env` file.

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

The shared demo password is read from:

```env
EMPLOYEE_SEED_PASSWORD
```

Running the script again skips accounts that already exist.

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

Install the dependencies:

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

The Gemini Help Assistant is available as a floating button across the application.

## API Endpoints

### Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Log in |
| `GET` | `/api/auth/me` | Authenticated | Retrieve the current user |

Public registration is disabled. Accounts are created by an administrator.

### Administrator

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/admin/users` | Administrator | Create a requester or employee account |

### Tickets

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/tickets` | Requester | Create a ticket |
| `GET` | `/api/tickets/requester/me` | Requester | View own tickets |
| `GET` | `/api/tickets/employee/:level` | Matching employee level | View assigned queue |
| `PATCH` | `/api/tickets/:id/process` | Employee | Forward or resolve a ticket |
| `PATCH` | `/api/tickets/:id/close` | Original requester | Confirm ticket closure |

### AI Assistant

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/chat` | Public or authenticated | Receive TicketFlow guidance from Gemini |

Example request:

```json
{
  "message": "How do I create a ticket?",
  "history": []
}
```

Example response:

```json
{
  "success": true,
  "reply": "Log in using your requester account and open the Create Ticket page..."
}
```

## Testing the API with Postman

Postman can be used to test authentication, authorization, ticket workflows and the AI assistant independently of the React frontend.

### 1. Test Login

```http
POST http://localhost:5000/api/auth/login
```

Body:

```json
{
  "email": "user@example.com",
  "password": "your-password"
}
```

Copy the returned JWT token.

### 2. Use Protected Endpoints

In Postman, select:

```text
Authorization
Type: Bearer Token
Token: YOUR_JWT_TOKEN
```

The token can then be used to test protected endpoints such as:

```text
GET /api/auth/me
POST /api/tickets
GET /api/tickets/requester/me
GET /api/tickets/employee/1
PATCH /api/tickets/:id/process
PATCH /api/tickets/:id/close
POST /api/admin/users
```

### 3. Test the AI Assistant

```http
POST http://localhost:5000/api/chat
```

Body:

```json
{
  "message": "What happens after Level 1?",
  "history": []
}
```

The endpoint can be tested without a token.

Adding a valid Bearer token allows the assistant to tailor its response to the authenticated user’s role.

### Recommended Postman Checks

- Valid and invalid login
- Missing authentication token
- Requester attempting to access an employee route
- Employee attempting to access another employee level
- Non-admin user attempting to create an account
- Ticket creation by a requester
- Ticket processing by the correct employee level
- Ticket closure by the original requester
- TicketFlow-related chatbot question
- Unrelated chatbot question
- Multi-turn chatbot conversation

## Security Rules

- Passwords are never stored as plain text.
- Authentication tokens are required for protected endpoints.
- Requesters can access only their own tickets.
- Employees can access only their assigned level.
- Employee identities cannot be supplied or modified through the frontend.
- Only administrators can create user accounts.
- Public registration is disabled.
- The Gemini API key is stored only on the backend.
- Chat input and conversation history are validated and limited.
- The AI assistant cannot perform ticket actions.
- `.env` files are excluded from Git.
- MongoDB credentials, JWT secrets, passwords and API keys must never be committed.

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